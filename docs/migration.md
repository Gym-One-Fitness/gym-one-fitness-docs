# Replacing the current gym management system

The [replacement decision](../architecture-decisions/0006-platform-migration.md) sets the destination. The [operational handover](delivery-plan.md#operational-handover) maps migration work to v1.0 through v3.0. A successful booking pilot alone does not authorise a live billing or access switch.

## Discovery

| Confirmed by Gym One | Working assumption | Evidence needed before migration |
| --- | --- | --- |
| Members use ClubLink | Staff likely use ClubManager in a browser | Walk through the staff dashboard. Confirm the supplier, permitted exports, identifiers and access to the [published API](https://api.clubmanagercentral.com/). Public documentation alone grants no access to gym data. |
| GoCardless collects recurring payments | Gym One likely has its own dashboard access | Verify account ownership, permissions, provider references and the system scheduling each collection. |
| Members show a phone QR code to a scanner | Hardware reuse is undecided | Identify the scanner and supplier, confirm integration support and test with representative phones. |

## Migration stages

1. **Inventory.** Record the current owner, target owner, permitted fields and reconciliation check for each dataset. Include members, plans, freezes, cancellations, balances, credits, staff assignments, future bookings, attendance, agreements and consent history. Assess which historical and inactive records still need retention.
2. **Build and validate.** Use fictional fixtures first. Extract, transform and validate before writing. Map source system, record type and legacy ID to the new ID. Quarantine ambiguous matches for review. Support dry runs, checkpoints and safe reruns. Protect temporary exports, restrict access and keep personal data out of logs.
3. **Rehearse.** Repeat the import after an interruption. Compare counts, individual balances, credits, next payments and future rosters. Verify membership claims under [AUTH-006](../authentication-and-security.md), provision staff through verified invitations and test scanner and reception workflows. Never grant roles from an import alone.
4. **Switch ownership.** Brief members and staff. Record the final source snapshot, pause changes for the affected workflow, import the last changes and reconcile. Assign one writer before reopening. Hold the switch if critical differences remain. Agree who can stop the transition and rehearse recovery first.
5. **Monitor and retire.** Reconcile the first live collections and review attendance and booking discrepancies with staff. After sign-off, retain required archives, revoke legacy access, remove runtime dependencies and securely delete temporary copies under the retention schedule.

## Billing handover

For each paying membership, match the customer, mandate, subscription or external schedule, amount, next due date and any pending collections. Flag unmatched or competing schedules. Verify exactly one scheduler is responsible for each payment before enabling collection. Never create charges as a side effect of importing history.

If reconciliation fails, pause new collection requests. Check provider activity and reconcile changes since the snapshot before restoring the previous writer. Preserve completed payments and live bookings. A database restore alone cannot undo external transactions.
