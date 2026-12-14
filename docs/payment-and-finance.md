# Payments and financial controls

**Recommended scope for v3.0** · [Requirements](../requirements.md) · [Membership rules](membership-management.md) · [Billing handover](migration.md#billing-handover)

Gym One should be able to explain what a customer owes, what was collected, what reached the bank and why those amounts differ. GoCardless is the agreed recurring provider. Account control, the one-off provider and the commercial decisions below remain open. These are planned controls.

## Collect once and recover safely

| Situation | Expected behaviour |
| --- | --- |
| Customer confirms a quote | Show the items, discounts, applicable tax, credits, amount payable, currency and next collection. Bind confirmation to a current server quote. Reserve credits once and collect only the remainder. |
| Customer changes a payment method | Use the approved provider journey. Keep masked references only. Verify the replacement before switching future collections. Detect revoked mandates and route the customer to recovery. Check pending attempts before rescheduling. |
| Checkout times out | Keep the attempt pending and show a reference. Query the provider before permitting another attempt. A return URL or screenshot cannot confirm payment. |
| Collection fails | Show the reason safe to share, amount outstanding, next retry date and action available. Notify once per change. Apply approved retry limits and [grace rules](membership-management.md). Stop retries after payment, cancellation of the obligation or escalation. |
| Money arrives after a booking hold expires | Check capacity again. Confirm once if permitted, otherwise record a recovery case and arrange the appropriate refund or credit restoration. |
| Customer pays part or too much | Allocate each amount to a specific obligation. Keep the remainder due or flag unallocated funds for review. Never silently apply surplus funds to another customer. |

Persist the payment intent before contacting a provider. Use a stable operation key across retries and reject reuse with different details. Verify events, deduplicate by provider, merchant account and event ID, and reconcile missing or conflicting events against provider records. Keep collection, invoice, payout and entitlement states separate.

## Keep a traceable financial history

- **Invoices and credit notes.** Give each issued document a unique number. Freeze line items, price versions, discounts, approved tax treatment, rounding and totals. Link corrections to the original invoice. Show receipts for confirmed payments. A credit note changes the amount owed. Track the return of funds separately.
- **Journal.** Record balanced debit and credit entries per currency with a source reference, effective time, recording time and actor. Post each economic event once. Correct errors with linked reversals. Keep outstanding debt, provider clearing balances, bank receipts, fees, refunds and voucher liabilities distinguishable. Use the [database conventions](../database/conventions.md) for exact amounts.
- **Refunds.** Support full and partial requests. Show the allocation back to the original payment method, voucher and service credit before approval. Reserve pending refunds against the remaining eligible amount. Track requested, approved, submitted, pending, completed, declined and failed outcomes. Reconcile an uncertain result before retrying.
- **Disputes and reversals.** Open a case against the original collection for a chargeback, Direct Debit claim or reversal. Record the amount, owner, deadline, evidence reference, fees and outcome. Hold overlapping refunds for review. Reconcile funds returned or recovered once, then reassess arrears and access. Preserve the original receipt.
- **Manual corrections.** Record reasons and supporting references for adjustments and write-offs. Require a different authorised reviewer for exceptions outside delegated limits. Keep a write-off distinct from payment, refund or cancellation.

## Reconcile and close each period

1. Match invoices and allocations to provider transactions, then match payout lines to bank deposits by merchant account, reference and currency. Identify missing, duplicate, delayed and unmatched items. A payout may include transactions from several days.
2. **Worked example.** A payout contains £100 collected, a £20 refund and £3 in fees. Expect £77 at the bank. A £75 deposit leaves a £2 exception. Replaying the import must leave one open exception with the same balance.
3. Give each exception an owner, age, reason and resolution history. Escalate overdue items. Resolve timing differences against a later statement. Never create a balancing payment to hide a variance.
4. Report collections by channel, discounts, tax where applicable, fees, refunds, disputes, net payouts, unpaid balances by age and outstanding voucher value. Separate invoiced totals from cash received. Reconcile opening balances plus movements to closing balances per currency.
5. Block close on unexplained material differences. Record reviewer sign-off and preserve a dated snapshot. Route late corrections to an open period with a link to the original entry. Provide a restricted accounting export with stable references, period, currency and control totals. A repeated export of the same snapshot must match.

## Access and release evidence

Mobile customers see their own timeline, invoices, receipts, credit notes, recovery actions and refund progress. The v4.0 customer portal follows the same rules. The v3.0 staff web portal provides restricted case review and period reporting. Recheck [permissions](../permissions.md) on every operation and download. Apply [SEC-009](../authentication-and-security.md) to sensitive actions. Keep bank details, private evidence and health information out of routine exports, notifications and logs.

Extend the [payments schema proposal](../database/schemas/payments.md) with allocations, journal entries and lines, credit notes, dispute cases, payout lines and period snapshots. During migration preserve source IDs and mark historical imports so they cannot initiate collections. Reconcile opening debt, credits, open disputes and pending refunds before enabling a single scheduler.

Use fictional fixtures and sandbox providers. Demonstrate a lost response followed by a webhook, two simultaneous partial refunds, a dispute during refund processing, a revoked mandate, a late reversal after close and the payout example above. Verify access denial, stable totals on replay and no duplicate charge, credit or booking.

## Decisions for Gym One and its accountant

- Confirm merchant ownership, payment channels, whether reception takes cash or external terminal payments, and who reconciles each channel. If enabled, require shift totals, counted amounts, signed variances and duplicate receipt checks.
- Agree retries, notices, refunds, split payment allocation, overpayments, dispute deadlines, write-off limits and approval responsibilities.
- Confirm tax registration and treatment, invoice numbering, rounding, accounting mappings, export format, reporting cut-off, retention, materiality and sign-off. Keep these configurable until approved.
