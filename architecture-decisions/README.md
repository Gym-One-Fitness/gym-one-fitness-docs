# Architecture decision records

Each record explains a significant choice, the alternatives considered and the costs we accept. **Accepted** means agreed for planning. Implementation progress belongs in the [delivery plan](../docs/delivery-plan.md).

| Record | Status | Decision |
| --- | --- | --- |
| [ADR-0001](0001-web-stack.md) | Accepted | Build a dedicated Next.js web application alongside the Expo mobile app |
| [ADR-0002](0002-domains-and-portals.md) | Accepted | Use one public domain with portal paths and separate identity and API hosts |
| [ADR-0003](0003-operational-rollout.md) | Accepted | Deliver essential web administration alongside mobile |
| [ADR-0004](0004-shared-identity.md) | Accepted | Centralise identity and enforce access in the shared API |
| [ADR-0005](0005-modular-api.md) | Accepted | Organise the shared ASP.NET Core API as a modular monolith |
| [ADR-0006](0006-platform-migration.md) | Accepted | Replace ClubLink and the underlying management system in stages |
| [ADR-0007](0007-recurring-payments.md) | Accepted | Retain GoCardless for recurring memberships |
| [ADR-0008](0008-qr-check-in.md) | Accepted | Present a mobile QR membership card to a gym scanner |
| [ADR-0009](0009-cloud-hosting.md) | Proposed | Compare Production hosting options including Azure UK South |
| [ADR-0010](0010-single-gym.md) | Accepted | Build a bespoke platform for one gym |
| [ADR-0011](0011-module-design.md) | Accepted | Use one library per module and direct command and query handlers |
| [ADR-0012](0012-persistence.md) | Accepted | Use PostgreSQL with EF Core and Npgsql for business data |
| [ADR-0013](0013-http-contract.md) | Accepted | Use Minimal APIs and versioned OpenAPI contracts |
| [ADR-0014](0014-worker.md) | Accepted | Process durable jobs in a dedicated .NET worker |
| [ADR-0015](0015-engineering-standards.md) | Accepted | Automate architecture, compatibility and release checks |
| [ADR-0016](0016-browser-sessions.md) | Accepted | Keep web tokens in a Next.js Backend for Frontend |
| [ADR-0017](0017-permissions.md) | Accepted | Combine roles with scoped permissions and current record checks |
| [ADR-0018](0018-test-environment.md) | Accepted | Run Foundation Test in a dedicated Railway Hobby workspace in Amsterdam |
| [ADR-0019](0019-test-recovery.md) | Accepted | Request Test backups manually and rehearse recovery on a disposable target |

## Recording a choice

Copy the [template](template.md), use the next number and a descriptive filename, and add an index entry. Use **Proposed**, **Accepted**, **Rejected** or **Superseded**. If a decision changes, preserve its rationale and link both records. Keep detailed feature lists and operational settings in their source documents.
