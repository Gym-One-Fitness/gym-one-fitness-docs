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
| [ADR-0009](0009-cloud-hosting.md) | Proposed | Compare cloud hosting options and trial a shared Azure App Service plan in UK South |

## Recording a choice

Copy the [template](template.md), use the next number and a descriptive filename, and add an index entry. Use **Proposed**, **Accepted**, **Rejected** or **Superseded**. If a decision changes, preserve its rationale and link both records. Keep detailed feature lists and operational settings in their source documents.
