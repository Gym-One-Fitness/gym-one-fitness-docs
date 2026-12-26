# Delivery plan

The [product roadmap](roadmap.md) sets the scope of six cumulative production releases. Start with the internal v0.x milestones. Dates, pilot participants and acceptance thresholds remain open. Use the checks below to decide when to advance. Milestones coordinate product scope and cross-repository evidence; API, mobile and web release independently on their own schedules under [release manifests](release-manifests.md).

## Delivery phases

The six phases in [ADR-0003](../architecture-decisions/0003-operational-rollout.md) describe the order of web and platform work. Product versions cover all clients and operations. The numbers differ because foundations precede v1.0 and community features expand existing portals.

| Phase | First delivery | Scope and example check |
| --- | --- | --- |
| 1 | v0.x | Build the API, identity and database. Prove permissions with fictional accounts across mobile and web. |
| 2 | v1.0 | Launch mobile with essential administration and present a public landing-page prototype for client review. An administrator activates a trainer, publishes a session and sees the mobile booking on the roster. The full public-site replacement and production cutover remain in phase 4. |
| 3 | v2.0 | Open staff and trainer portals. Reception records visits and trainers manage assigned customers and schedules. Programme assignment follows in v4.0. |
| 4 | v3.0 | Replace the public website. Check content, joining, redirects, sign-in and existing portal and app links. |
| 5 | v4.0, expanded in v5.0 | Deliver customer self-service, then community and shop features. Verify shared records, privacy and audience controls. |
| 6 | v6.0 | Expand business management and analytics. Reconcile reports against authoritative records and restrict access by role. |

See the [web plan](../web-application.md) for addresses and portals. Confirm the [booking pilot](product-brief.md) with gym staff before phase 2.

## Internal milestones

| Milestone | Build | Demonstrate before moving on |
| --- | --- | --- |
| v0.1 | Foundation and scaffolding | Verify mobile, web and API builds against [Test](staging.md). Run CI checks, a database migration and a recovery exercise with fictional data. |
| v0.2 | Authentication and identity | Sign in on both clients, recover an account and deny access after revocation. Verify privileged MFA. |
| v0.3 | Profiles and settings | Register without a membership and verify that a profile change appears on both clients using the same account. |
| v0.4 | Exercise library | Publish an exercise through authorised tooling and find it in the mobile library. |
| v0.5 | Workout planning and tracking | Build a template, record sets and review a completed workout after editing the plan. |
| v0.6 | Offline storage and synchronisation | Restart offline, reconnect and retry. Preserve pending entries without duplicate uploads or cross-account exposure. |
| v0.7 | Progress | Verify charts, goals and personal records against known workout and measurement data. |
| v0.8 | Membership and digital card | Link a verified member, reject a duplicate claim and test QR presentation, suspension and assisted entry with reception. |
| v0.9 | Bookings, notifications and essential administration | Test invitations, publishing, reminders and cancellation. Race two eligible customers for the last place and verify a single confirmation on the roster. |
| v1.0-beta | Internal testing followed by selected members | Run the booking pilot on iOS and Android with web administration. Record completion, staff assistance, failures and support requests. Resolve or isolate unsafe workflows before launch. |
| v1.0 | Production launch | Verify [mobile recovery and upgrade scenarios](mobile-completeness.md) on both platforms. Complete the release checks below and confirm who supports members and handles interruptions. |

Start with the [Foundation verification guide](foundation-readiness.md). For later milestones, use the [release scenarios](release-scenarios.md) alongside the [engineering workflow](engineering-quality.md). Track missing manual checks separately from CI results.

Use [ticket testing and bundled Test verification](release-candidate-verification.md) when a large feature or a release is ready for integrated Test evidence. A release-candidate ticket and one reviewed `dev` → `test` promotion per repository coordinate the bundle; individual tickets do not each need a deployment. Test fixes return to `dev` before the updated candidate is promoted again.

## Security checks by milestone

Use the [threat model](threat-model.md) as the acceptance checklist. These checks apply alongside the feature milestones.

- **Foundation and v0.2** — verify the browser session boundary, least privilege, recovery, administrator provisioning and offboarding before relying on privileged accounts.
- **Before the member pilot** — confirm age rules, privacy notices, retention, identity proof, export safeguards and assisted check-in. Test the restricted administrator fallback before enabling entry. Run an [incident exercise](security-operations.md) before real customer data is introduced.
- **Later releases** — confirm financial authority before live billing, file validation before uploads and safeguarding before messaging. Review health processing before collecting sensitive information, including early fitness measurements. Keep report delivery disabled until an authorised release process is approved.

## Production release checks

Before each release, exercise the [common requirements](roadmap.md#every-production-release) on affected platforms. Check accessible journeys, permission failures, compatibility with supported installed apps, performance, recovery and rollback in Test. Review privacy and terms against actual processing. Record outstanding issues, the release decision and who can pause rollout. Record each deploying repository's production manifest and approval under [release manifests](release-manifests.md).

| Version | Evidence for release |
| --- | --- |
| v1.0 | A member completes an offline workout, synchronises it once and books a supported session visible to administrators. Verify mobile card and scanner compatibility before live entry. Keep unverified workflows in pilot and publish known limits. |
| v2.0 | Rehearse [incident review and closure recovery](booking-and-operations.md). Staff handle a visit, waiting list and reschedule without losing the original place on failure. Trainers see only assigned clients. Reconcile migrated attendance, customer and booking records with staff. |
| v3.0 | Verify [membership transitions](membership-management.md), agreement evidence and access at expiry and after late payments. Trace joining through invoicing, collection, refund and cancellation. Reconcile payment obligations, first live collections and net deposits. Rehearse [financial close and reversal handling](payment-and-finance.md). Obtain gym sign-off before decommissioning ClubManager. |
| v4.0 | Verify programme history across clients. Revoke trainer sharing and deny the next unauthorised read. Require an approved report release process and test owner-only access to released results. |
| v5.0 | Test opt-in rankings, audience changes, moderation, one-time redemption and a shop order through collection. Verify wallet pass revocation before enabling passes. |
| v6.0 | Match reports to underlying transactions, test automation permissions and deploy an isolated demo with no live integrations or customer records. Review distribution rights before licensing. |

## Operational handover

Start [migration discovery](migration.md#discovery) during the foundation work. Identify a single system authorised to update each workflow and agree a fallback with staff. Rehearse the [migration stages](migration.md#migration-stages) before transferring live responsibility.

- **v1.0** keeps the existing system running. Verify ClubManager access, membership linking, scanner compatibility and timetable ownership before enabling workflows. Never accept competing bookings against two independent capacities.
- **v2.0** transfers rehearsed visits, scheduling and customer operations in stages. Keep current billing in place and compare membership status and balances.
- **v3.0** targets independence. Verify merchant control, mandates, next collection dates, pending charges and a single scheduler per obligation. Pause on unresolved critical differences. Reconcile external activity before restoring a previous writer. Retire legacy access only after [financial handover](migration.md#billing-handover), staff acceptance and archiving.

## Questions for discovery

| Confirm with the gym | Proposed starting point |
| --- | --- |
| What can members book today? Who controls the schedule, capacity, booking windows, cancellations, and no-shows? | Pilot one type of scheduled group session. If the gym runs open-floor access only, revise the MVP around joining, opening hours, and member access. |
| What system owns memberships and the timetable? Can it support an integration or export? | Allow self-registration without a membership. If no integration is available, consider staff verification when customers link existing memberships. |
| Who can book, how does staff verify eligibility, and are there guest or age restrictions? | Give booking access to staff-approved members, with eligibility enforced by the backend. |
| Who handles changes and member support? What happens when a session is cancelled? | Give staff a roster and agree a contact process for the pilot. |
| Which devices and distribution route should the pilot support? | Test iOS and Android with the pilot group and confirm browsers for web administration. |
| Who supplies and approves the site content, brand assets, and member notices? | Start from gym-approved hours, location, membership copy, photos, and contact details. |

Record the decision, owner, and affected scope for each answer. Fit the backlog to the gym’s actual workflow before committing to launch dates or vendors.

## Proposed first backlog

1. Walk through onboarding, booking, cancellation, full sessions and attendance with gym staff. Establish which systems own memberships and scheduling.
2. Capture booking rules and cancellation examples. Agree who contacts affected customers.
3. Sketch mobile booking screens and web onboarding, publishing and roster workflows.
4. Plan test environments, fictional accounts, first administrator setup and membership linking.
5. Define the [shared contracts](../contracts/README.md) and verify the [booking pilot](product-brief.md) across devices.
