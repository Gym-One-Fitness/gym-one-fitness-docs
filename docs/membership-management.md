# Membership management

**Agreed scope · Planned delivery** · [Requirements](../requirements.md) · [Roadmap](roadmap.md) · [Permissions](../permissions.md)

The v0.8 pilot within v1.0 needs safe linking to existing records. v3.0 adds joining, membership changes and billing. Gym One still needs to approve the commercial rules below.

## One customer, one verified link

For REQ-009, REQ-072, DAT-006 and [AUTH-026](../authentication-and-security.md), keep the login, customer record and membership periods distinct. A non-member can register. A matching email, phone or name can flag a possible duplicate but cannot prove ownership.

1. Hold conflicting claims for review. Give the applicant a neutral status without revealing another account. Leave unrelated account functions available.
2. An authorised reviewer checks independent proof and compares only necessary identifiers. Record the outcome, reason, reviewer, time and source IDs. Allow rejection or escalation when evidence conflicts.
3. Link the verified account to the chosen customer once. Preserve historic IDs, agreements, bookings and financial references. Never combine credentials, roles, health files or mandates automatically. Block conflicting writes and reconcile totals before resolving the case.
4. If linked incorrectly, revoke affected access immediately, investigate possible disclosure and record a corrective decision. Test competing claims, repeated imports and reversal without a second membership or collection.

## Membership lifecycle

Track account access, membership state and payment obligations separately. A scheduled change has its own effective date so a freeze or payment event cannot silently erase a cancellation. The API checks the current record and authorised actor before applying any change.

| Event | Transition and effect |
| --- | --- |
| Join now or later | Pending → active once the agreed start time and all joining conditions are met. Show the start date. A withdrawn application becomes cancelled and cannot activate later. |
| Freeze and resume | Active → frozen → active on the agreed dates if still eligible. Preview fees, new end date, benefits and affected bookings before confirmation. |
| Miss a payment | Active → grace period → suspended if the qualifying debt remains at the deadline. Show the deadline and exactly which benefits remain available. |
| Resolve arrears | Grace period or payment suspension → active after verified settlement if still eligible. Preserve other restrictions and future changes. |
| Cancel at period end | Active → cancellation scheduled → cancelled at the confirmed boundary. Eligible benefits continue until then. Allow withdrawal before the cut-off and restore the underlying state. |
| Cancel immediately | An authorised operator may end a live membership early under an approved exception. Record the reason, effective time and financial consequences. Cancel conflicting future actions. |
| Reach a fixed end date | A live term expires unless renewed or extended. A scheduled resume cannot reopen an ended term. |
| Reinstate | Recheck eligibility, debt, price and agreement after suspension, cancellation or expiry. Record a new period after a closed term. Preserve the original end date and any gap in access. |
| Extend | Record the original and revised end dates, reason, authoriser and effect on costs and allowances. Require explicit review of any conflicting cancellation or renewal. |

Use the gym’s local time for displayed boundaries and store unambiguous instants. Entitlements start at the effective instant and end just before the exclusive end instant. Test either side of each boundary, including clock changes. Apply each decision once, even after retries or delayed jobs. Reject stale changes and show a fresh preview.

## Prices, agreements and balances

- **Plan changes (REQ-040, REQ-080).** Pin the plan and price version to each term. Preserve grandfathered prices across eligible renewals. Before a mid-term change, show the unused portion credited, new portion charged, discounts, net amount, effective date and next collection. Requote if price, dates or eligibility change. Reconcile charge and credit lines to the confirmed total.
- **Agreement history (REQ-082).** Display the exact terms before confirmation. Bind acceptance to the verified customer, membership, offer, immutable terms version, channel and time. Keep prior versions readable by the customer and authorised reviewers. Separate optional marketing choices. If required terms change before confirmation, show them again. Preserve unknown legacy acceptance as unknown.
- **Debt (REQ-066, REQ-083).** Derive outstanding amounts from obligations, settled payments and adjustments. Show customers the amount, due date, dispute or payment route and restrictions. Recheck at entry and booking, including future reservations. Give reception only the eligibility result and next step. Allow sign-in, support and payment during restrictions. A late payment cannot reopen a cancelled term. Test partial settlement, disputes and repeated or out-of-order provider events.

## Short stays and complimentary access

| Offer (REQ-081) | Required controls |
| --- | --- |
| Paid day pass | Show the validity window, entry limits and included services. Confirm payment before activation. Prevent repeat fulfilment and enforce expiry at the scanner. |
| Limited trial | Check prior use against the verified customer. Enforce time, visit and service limits across accounts and devices. |
| Complimentary membership | Require an authorised issuer, reason, named beneficiary, defined benefits and end date. Record a zero price without starting a collection. Audit revocation. |

Keep these offers separate from guest invitations. State whether the offer can coexist with another term. Require a fresh decision and agreement to start a paid recurring plan.

## Delivery checks

Mobile customers can preview changes, review agreements and track outcomes. The public website supports joining in v3.0. Staff use the web portals for case review and authorised exceptions. The later customer portal reuses the same rules. Show pending outcomes until confirmed by the API.

Test with fictional customers. Prove that a retry creates one change, withdrawing a cancellation preserves exactly one renewal, and a failed renewal followed by cancellation and late settlement leaves access closed. Verify the same outcome in billing, QR entry, bookings, allowances and customer history. Check denied actions and sanitised audit evidence.

## Decisions for Gym One

- Agree start and expiry conventions, notice and withdrawal deadlines, freeze limits, reinstatement criteria and who can approve exceptions.
- Set grace periods, debt thresholds, treatment of disputes and partial payments, and effects on existing bookings and access.
- Approve proration units and rounding, grandfathering rules, renewal notices and how credits or refunds are handled.
- Set pass prices, validity, trial limits, repeat eligibility and complimentary approval limits.
- Confirm acceptable linking evidence, review responsibilities, agreement retention and when renewed acceptance is required.
