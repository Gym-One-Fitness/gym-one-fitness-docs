# ADR-0006 — Replace the existing gym management platform in stages

**Accepted** · 13 December 2026

## Context

Gym One uses ClubLink. [ClubManager describes ClubLink as its member app](https://www.clubmanagercentral.com/clublink/). Confirm the staff system, export coverage and permitted access before choosing an extraction method.

## Decision and rationale

Replace ClubLink and the management system behind it. Gym One Fitness will own accounts, memberships, schedules, credits, bookings, attendance and financial records. Retain [GoCardless for collections](0007-recurring-payments.md). Assign one system to update each record type throughout the transition.

Isolate legacy imports in a .NET migration tool in the API repository. Prefer an authorised API when it covers the required records. Otherwise use structured exports or request provider assistance. Retire the legacy integration after reconciliation and sign-off.

## Alternatives and trade-offs

| Approach | Benefit | Cost and judgement |
| --- | --- | --- |
| Phased replacement | Rehearsals expose gaps before members depend on the new system | Requires explicit ownership and reconciliation during transition. |
| Permanent ClubLink integration | Less initial migration work | Retains a dependency on the platform the gym intends to replace. |
| Single unrehearsed switch | Shorter overlap | A missing booking, credit or payment schedule could disrupt live operations. |

## Consequences

Follow the [migration plan](../docs/migration.md) and [data requirements](../requirements.md#data-management). Require repeatable imports, verified membership linking, a tested recovery path and staff acceptance before switching live operations.

## Review triggers

Revisit sequencing if access, export coverage, payment ownership or scanner compatibility prevents a safe handover.
