# Shared API contracts

This directory is the home for the versioned contract used by the web app, mobile app and [ASP.NET Core API](https://github.com/Gym-One-Fitness/gym-one-fitness-api). Use REST and JSON under `/api/v1` with OpenAPI and generated TypeScript clients. Follow the [HTTP conventions](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/main/docs/http.md) for Problem Details, stable error codes and idempotency keys. Define endpoint names, retry windows and request and response schemas once the booking rules are agreed.

| First interaction | Behaviour to specify |
| --- | --- |
| Read the timetable and a session | Time range, session status, venue time, and availability shown to members. |
| Create a booking | Eligibility, full or cancelled sessions, duplicate requests, and the confirmed booking returned by the server. |
| Read and cancel a member’s booking | Booking ownership, cancellation cutoff, and the state returned after cancellation. |
| Publish or cancel a session and view a roster | Staff permissions, existing bookings, and the information staff can see. |

## Web administration and mobile compatibility

For [WEB-006 through WEB-009](../requirements.md#web-specific-requirements), specify the following operations before implementation.

- Restrict staff and trainer invitations, reissues, revocations and role grants to administrators. Enforce fresh authentication for privilege changes, verified recipient identity and MFA before activation. Define results for expired, revoked, replaced, already accepted and mismatched invitations. Retrying acceptance must never duplicate a grant.
- Publish service capacity and trainer availability through the same records used for mobile booking. Reflect a confirmed mobile booking on the web roster. A cancellation must update both clients.
- Check location and eligibility on manual check-in, record the acting staff member and prevent duplicate attendance on retries. Return only fields needed for reception.
- Preserve contracts used by installed mobile versions. Test an older supported client against new web-originated records before release.

## Entry and recurring payments

- **REQ-011 and MOB-005.** Define the mobile card response, renewal and scanner submission. Return confirmed, expired, ineligible or unavailable outcomes. Displaying a code alone never confirms attendance. Test repeated scans, staff fallback after an uncertain result and a membership suspended since card issue. Count one visit across both channels.
- **REQ-064, REQ-065 and DAT-007.** Verify GoCardless events before applying them. Deduplicate by event ID and reconcile late or conflicting updates against provider records. Test a delayed payment confirmation across the [billing handover](../docs/migration.md#billing-handover). Both clients must show the same payment status without generating another charge.

## Additional services and blood work

Use the [shared requirements](../requirements.md) (REQ-010, REQ-018 and REQ-019) to extend the booking contract.

- Return service details and available slots from the catalogue. Check provider and resource conflicts across services even when two bookings have different start times.
- Keep report contents and download links out of booking responses and rosters. Verify the customer and appointment match before attaching results. Define who can submit, correct and release reports once the source is agreed.
- Test that customers can retrieve only their own released reports. Include two appointments for the same customer, a report awaiting release and a staff member who can manage the appointment but cannot read the report.

Cover the normal response and failure cases in the first version. Include examples for an ineligible member, the final available space, a repeated request, and a session cancellation.
