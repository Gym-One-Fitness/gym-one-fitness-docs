# Shared API contracts

This directory is the home for the versioned contract used by the web app, mobile app and [ASP.NET Core API](https://github.com/Gym-One-Fitness/gym-one-fitness-api). Define the transport, endpoint names, and request and response schemas once the booking rules are agreed.

| First interaction | Behaviour to specify |
| --- | --- |
| Read the timetable and a session | Time range, session status, venue time, and availability shown to members. |
| Create a booking | Eligibility, full or cancelled sessions, duplicate requests, and the confirmed booking returned by the server. |
| Read and cancel a member’s booking | Booking ownership, cancellation cutoff, and the state returned after cancellation. |
| Publish or cancel a session and view a roster | Staff permissions, existing bookings, and the information staff can see. |

## Additional services and blood work

Use the [shared requirements](../requirements.md) (REQ-010, REQ-018 and REQ-019) to extend the booking contract.

- Return service details and available slots from the catalogue. Check provider and resource conflicts across services even when two bookings have different start times.
- Keep report contents and download links out of booking responses and rosters. Verify the customer and appointment match before attaching results. Define who can submit, correct and release reports once the source is agreed.
- Test that customers can retrieve only their own released reports. Include two appointments for the same customer, a report awaiting release and a staff member who can manage the appointment but cannot read the report.

Cover the normal response and failure cases in the first version. Include examples for an ineligible member, the final available space, a repeated request, and a session cancellation.
