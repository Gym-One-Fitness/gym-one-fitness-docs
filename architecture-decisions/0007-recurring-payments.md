# ADR-0007 — Retain GoCardless for recurring memberships

**Accepted** · 13 December 2026

## Context

Gym One already collects recurring membership fees through GoCardless. The replacement must preserve continuity and prevent missed or duplicate collections (REQ-064 and REQ-065).

## Decision and rationale

Keep GoCardless behind a payment interface. Memberships owns plan terms and eligibility. Payments records mandates by provider reference, schedules, collection outcomes, refunds and adjustments. GoCardless processes Direct Debits. Reconcile local records against provider activity.

## Alternatives and trade-offs

| Approach | Benefit | Cost and judgement |
| --- | --- | --- |
| Retain GoCardless behind an adapter | Preserves the current collection channel and isolates provider behaviour | Requires reference mapping and reconciliation. |
| Change provider at launch | Opportunity to renegotiate terms | Adds mandate migration risk during a platform change. |
| Embed provider calls in membership rules | Less initial code | Couples eligibility and plan changes to provider-specific workflows. |

## Consequences

Dashboard access is assumed for planning only. Verify merchant ownership, integration rights and who schedules collections. [GoCardless guidance on moving subscriptions](https://support.gocardless.com/hc/en-gb/articles/18051582665116-How-to-move-subscriptions-to-an-app) illustrates why matching a mandate alone cannot establish schedule continuity. Confirm the process for this account before changing live billing. Test the [handover checks](../docs/migration.md#billing-handover). One-off payment provider selection remains open.

## Review triggers

Revisit if the existing account cannot support the new integration or if mandate continuity requires a different arrangement.
