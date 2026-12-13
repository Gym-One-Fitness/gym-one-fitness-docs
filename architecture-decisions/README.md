# Architecture decision records

Each record explains a significant choice, the alternatives considered and the costs we accept. **Accepted** means agreed for planning. Implementation progress belongs in the [delivery plan](../docs/delivery-plan.md).

| Record | Status | Decision |
| --- | --- | --- |
| [ADR-0001](0001-web-stack.md) | Accepted | Build a dedicated Next.js web application alongside the Expo mobile app |
| [ADR-0002](0002-domains-and-portals.md) | Accepted | Use one public domain with portal paths and separate identity and API hosts |
| [ADR-0003](0003-operational-rollout.md) | Accepted | Deliver essential web administration alongside mobile |
| [ADR-0004](0004-shared-identity.md) | Accepted | Centralise identity and enforce access in the shared API |

## Recording a choice

Copy the [template](template.md), use the next number and a descriptive filename, and add an index entry. Use **Proposed**, **Accepted**, **Rejected** or **Superseded**. If a decision changes, preserve its rationale and link both records. Keep detailed feature lists and operational settings in their source documents.
