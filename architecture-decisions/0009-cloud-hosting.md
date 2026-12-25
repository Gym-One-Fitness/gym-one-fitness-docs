# ADR-0009 — Cloud hosting for the web app, identity and API

**Proposed** · Drafted 13 December 2026 · Decision date pending

**25 December 2026 — Foundation Test.** The owner selected Railway Hobby in Amsterdam for Next.js, API, identity, worker and PostgreSQL. [ADR-0018](0018-test-environment.md) records why this replaces the Vercel split and sets the budget. [ADR-0019](0019-test-recovery.md) governs Test backups. The UK South comparison and prices below remain a separate Production proposal.

## Context

Gym One needs the [Next.js portals](0002-domains-and-portals.md), [Duende IdentityServer](0004-shared-identity.md) and [modular ASP.NET Core API](0005-modular-api.md) available together for the first operational pilot. The Expo app runs on members’ devices. App builds and store distribution have a separate budget.

The busiest few minutes matter more than average traffic. Members may scan in, book the last class place and sign in while reception staff update bookings. An outage can affect entry as well as the website. The team also needs to protect private health reports and reconcile payments during the [ClubLink migration](0006-platform-migration.md).

Compare the options on operating effort, fixed and variable costs, response time after idle periods, isolation, recovery and data location. Assume one gym, modest initial traffic and a UK region for comparison. The gym has yet to confirm the budget, peak workload, acceptable downtime, data loss tolerance and permitted storage locations.

## Decision and rationale

**Trial Azure App Service in UK South for the pilot.** Deploy three separate Linux apps on one dedicated plan with Always On enabled. The team can release the web app, API and identity service independently while paying for a common pool of compute. [Apps in a plan share capacity and scale together](https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans). A traffic spike or instance failure can therefore affect all three. Test that risk before moving live entry or billing.

| Workload | Proposed setup |
| --- | --- |
| Website and portals | Serve one Next.js app on `gymonefitness.co.uk`. During transition, route only launched portal paths, their static assets and callbacks to the new app through a reverse proxy. Keep the existing homepage live. Test redirects and prevent shared caching of private pages. |
| Sign-in | Serve Duende at `auth.gymonefitness.co.uk`. Persist signing keys and ASP.NET Core Data Protection keys outside the app filesystem. Restrict each app’s access and rehearse rotation and rollback. |
| Business API | Serve the modular API at `api.gymonefitness.co.uk`. Persist pending work before acknowledging a webhook. Make retries safe across restarts and multiple instances. Run migration tools separately with temporary, limited credentials. |
| Relational data | Price Azure Database for PostgreSQL Flexible Server as a reference. Use a shared business database with one schema per module and a separate identity database and credentials. Confirm engine and provider compatibility separately. |
| Files and secrets | Use private Blob Storage for reports and photos, with API authorisation for each read. Use managed identities and Key Vault for secrets. Connect apps to the database through [virtual network integration](https://learn.microsoft.com/en-us/azure/app-service/overview-vnet-integration). |
| Operations | Use Azure Monitor and Application Insights for latency, errors, resource pressure and alerts. Track scanner failures, sign-in failures and delayed payment events without logging QR values, tokens or health data. |

## Alternatives and trade-offs

| Setup | Benefit | Cost or limitation | When to choose it |
| --- | --- | --- | --- |
| Azure App Service, shared Linux plan | Predictable compute cost and few services to operate | Shared CPU, memory and failure risk. Extra instances scale the whole plan. | Pilot preference if all three apps meet peak targets together. |
| Azure Container Apps with managed PostgreSQL and Blob Storage | Independent scaling and [consumption billing](https://learn.microsoft.com/azure/container-apps/billing) for each app | Keeping the API and sign-in responsive during quiet periods still costs money. Requires container delivery and scaling configuration. | Prefer if one workload dominates the shared plan or background jobs become substantial. |
| AWS London, [ECS on Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate-Regions.html), RDS and S3 | Separate tasks and resource limits for each service | Price always-running tasks, load balancing, private networking, logs and database capacity together. More network configuration to operate. | Prefer if the operator already maintains AWS infrastructure or needs stronger workload isolation. |
| Google Cloud London, Cloud Run, [Cloud SQL](https://docs.cloud.google.com/sql/docs/postgres/region-availability-overview) and Cloud Storage | Independent scaling for web and API traffic | [Warm instances incur charges](https://docs.cloud.google.com/run/docs/configuring/min-instances). Include database, ingress and background processing costs. | Prefer if measured demand is intermittent and first-request latency meets the check-in target. |
| Linux VM with containers, managed database and object storage | Direct control and a simple compute bill | The team owns [OS updates](https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-update-management.html), reverse proxy, capacity and host recovery. A single VM is a shared failure point. | Consider only if the savings cover the extra operations work and someone owns recovery. |

Start with App Service because all three applications need to be responsive at opening time and the team can operate one pool of compute without maintaining a host. Use Azure Container Apps as the first comparison during the trial. Keeping the region, database and file storage the same will help isolate the cost and performance impact of scaling each app independently. Only the App Service option has been priced so far.

### Pilot cost model

Indicative UK South rates from the [Azure Retail Prices API](https://learn.microsoft.com/en-us/rest/api/cost-management/retail-prices/azure-retail-prices), checked 13 December 2026. The example uses GBP consumption prices, 730 hours and one environment. It assumes one app instance and one database server hosting both databases, with no discounts, free credits or standby replica.

| Item | Calculation | Monthly estimate |
| --- | --- | ---: |
| One Linux Basic B2 plan for all three apps | 730 hours × £0.0267 | £19.49 |
| One [burstable B2s PostgreSQL server](https://learn.microsoft.com/azure/postgresql/compute-storage/concepts-compute) | 730 hours × £0.058 | £42.34 |
| Database storage | 32 GB × £0.1014 | £3.24 |
| **Compute and database subtotal** | **Rounded after summing unrounded figures** | **£65.08** |

This sizes a trial. The database accounts for most of the subtotal. Scaling web compute to zero would leave that cost in place. A second identical app instance adds about £19.49 per month and still leaves the database as a single point of failure. Price [database high availability](https://learn.microsoft.com/azure/postgresql/high-availability/concepts-high-availability) on a supported tier separately.

Before accepting, compare the same service hours, peak capacity, redundancy and storage across finalists. Include non-production resources, proxy and networking, file storage and requests, backups, outbound traffic, secrets, log ingestion, support, tax and operator time. Track Duende licensing, messages and third-party fees separately. Set a monthly ceiling and budget alerts with the gym. Record the full estimate and pilot spend here before selecting production capacity.

## Consequences

- **Run the pilot in isolation.** Keep development, testing and production credentials, data and signing keys separate. Use fictional data for load and recovery tests. Confirm the gym controls billing, DNS and emergency access. Check where backups, logs, support access and third-party processing occur against the [privacy draft](../privacy-policy.md).
- **Measure the member experience.** Agree peak request volumes and response time targets with reception. Test a cold deployment and a busy class changeover with concurrent QR scans, sign-ins, bookings and web traffic. Record 95th percentile response times, errors, memory use, database connections and CPU credits. Verify only one customer gets the last place.
- **Prove recovery.** Agree maximum data loss and restoration time under [DAT-004 and DAT-005](../requirements.md#data-management). Rehearse a [point-in-time database restore](https://learn.microsoft.com/en-us/azure/postgresql/backup-restore/concepts-backup-restore) and recovery of files and keys in isolation. Measure recovery time, preserve deletions, verify report access and reconcile external payment events before resuming workers.
- **Rehearse cutover and rollback.** Keep the previous release available and database migrations compatible with it. Verify mobile clients, web callbacks and access controls during rollout. Test [reception fallback](0008-qr-check-in.md) during a cloud outage when the staff portal may also be unavailable. Follow the [billing handover](../docs/migration.md#billing-handover) so only one scheduler can initiate collections.

## Review triggers

Revisit the shared plan if public traffic slows check-in or sign-in, measured costs exceed the agreed ceiling, recovery drills miss targets, or another branch changes the peak workload. Consider isolating the busiest app first. Reopen provider selection if data location, licensing or support needs rule out the proposed setup.
