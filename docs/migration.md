# Replacing the current gym management system

The [replacement decision](../architecture-decisions/0006-platform-migration.md) sets the destination. The [operational handover](delivery-plan.md#operational-handover) maps migration work to v1.0 through v3.0. A successful booking pilot alone does not authorise a live billing or access switch.

## Discovery

| Confirmed by Gym One | Working assumption | Evidence needed before migration |
| --- | --- | --- |
| Members use ClubLink | Staff likely use ClubManager in a browser | Walk through the staff dashboard. Confirm the supplier, permitted exports, identifiers and access to the [published API](https://api.clubmanagercentral.com/). Public documentation alone grants no access to gym data. |
| GoCardless collects recurring payments | Gym One likely has its own dashboard access | Verify account ownership, permissions, provider references and the system scheduling each collection. |
| Members show a phone QR code to a scanner | Hardware reuse is undecided | Identify the scanner and supplier, confirm integration support and test with representative phones. |

### v0.1 discovery register

Opened 13 December 2026 for [docs #6](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/6) under [DAT-006 and DAT-007](../requirements.md#data-management). All checks below are open. The existing systems remain authoritative. Use fictional examples and supplier documentation only. Do not collect credentials, customer records, QR payloads or live exports.

| Workflow | Current writer or authority | Fallback while unresolved | Contact | Next verification and evidence |
| --- | --- | --- | --- | --- |
| Member records and exports | Existing staff system. ClubManager and export rights unconfirmed. | Keep staff updates in the existing system. Defer extraction. | Unassigned · gym operations | Identify the dashboard and supplier. Obtain written authorisation, permitted fields, identifier rules and a fictional export or API schema. |
| Membership proof | Current membership administrator and system, exact process unknown. ClubLink use confirms only the member app. | Leave existing memberships unchanged. Refer uncertain claims to the gym. | Unassigned · membership lead | Walk through an approved proof of control, duplicate claim and disputed match with fictional profiles. Record who can resolve exceptions under [AUTH-006](../authentication-and-security.md#sign-in-and-registration). |
| Timetable, capacity and cancellations | Existing scheduling process, system and supported classes unknown. | Keep a single existing roster. Leave new bookings disabled. | Unassigned · scheduling lead | Confirm whether sessions run. Trace publication, last place, cancellation and attendance with staff. Record the sole writer and who handles changes. |
| QR entry and attendance | Existing phone-to-scanner workflow. Attendance writer and device interface unknown. | Retain current entry procedure. Agree outage assistance with reception before any trial. | Unassigned · reception and supplier | Identify hardware, supported interface and attendance system. Request a test environment for fictional iOS and Android scans, expiry, duplicate scans and outages under [ADR-0008](../architecture-decisions/0008-qr-check-in.md). |
| Recurring collections | GoCardless processes collections. Merchant access and the system scheduling each charge are unknown. | Keep existing schedules running. Create no new mandates, subscriptions or payment requests. | Unassigned · finance lead | Confirm merchant control and integration rights. Trace a fictional obligation through mandate, scheduler, next due date, pending collection and outcome. Verify a single scheduler under [ADR-0007](../architecture-decisions/0007-recurring-payments.md). |

For each answer, replace the unassigned contact with the responsible role or agreed contact, date the check and link sanitised evidence. Record unresolved differences and the next action. Follow the [operational handover](delivery-plan.md#operational-handover) before changing any writer.

## Migration stages

1. **Inventory.** Record the current owner, target owner, permitted fields and reconciliation check for each dataset. Include members, plans, freezes, cancellations, balances, credits, staff assignments, future bookings, attendance, agreements and consent history. Assess which historical and inactive records still need retention.
2. **Build and validate.** Use fictional fixtures first. Extract, transform and validate before writing. Map source system, record type and legacy ID to the new ID. Quarantine ambiguous matches for review. Support dry runs, checkpoints and safe reruns. Protect temporary exports, restrict access and keep personal data out of logs.
3. **Rehearse.** Repeat the import after an interruption. Compare counts, individual balances, credits, next payments and future rosters. Verify membership claims under [AUTH-006](../authentication-and-security.md), provision staff through verified invitations and test scanner and reception workflows. Never grant roles from an import alone.
4. **Switch ownership.** Brief members and staff. Record the final source snapshot, pause changes for the affected workflow, import the last changes and reconcile. Assign one writer before reopening. Hold the switch if critical differences remain. Agree who can stop the transition and rehearse recovery first.
5. **Monitor and retire.** Reconcile the first live collections and review attendance and booking discrepancies with staff. After sign-off, retain required archives, revoke legacy access, remove runtime dependencies and securely delete temporary copies under the retention schedule.

## Billing handover

For each paying membership, match the customer, mandate, subscription or external schedule, amount, next due date and any pending collections. Flag unmatched or competing schedules. Verify exactly one scheduler is responsible for each payment before enabling collection. Never create charges as a side effect of importing history.

If reconciliation fails, pause new collection requests. Check provider activity and reconcile changes since the snapshot before restoring the previous writer. Preserve completed payments and live bookings. A database restore alone cannot undo external transactions.
