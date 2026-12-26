# Product brief

> The booking pilot tests one part of [Gym One Essentials](roadmap.md#gym-one-essentials). The workflows below span multiple [delivery phases](delivery-plan.md#delivery-phases). Essential web administration accompanies the mobile launch. The full [web plan](../web-application.md) covers later portals and public pages.

## Goal

Help prospective members find the gym and understand how to join. Give current members one place to see upcoming sessions and manage their bookings. Give staff a clear view of session capacity and attendance with less manual coordination.

The initial release allows customers to register without a membership or invitation. Existing members can link their membership after verification. The proposed booking pilot assumes the gym runs scheduled group sessions with limited spaces. Confirm that assumption with the gym.

Follow the [booking rules and release checks](booking-and-operations.md) for eligibility, attendance and later operational workflows.

## Proposed booking workflows by phase

| Audience and surface | Features |
| --- | --- |
| Administrators on web (phase 2) | Invite staff and personal trainers, configure services and publish slots, and verify mobile bookings against the roster. |
| Prospective members on web (phase 2 prototype; phase 4 full site) | A landing-page prototype for client review in v1.0. The full site follows with opening hours, location, facilities, membership information, and a contact or joining route. |
| Customers on mobile (phase 2) and web (phase 5) | Self-registration, sign-in, recovery and browsing services and plans. Eligible customers can book sessions, review upcoming bookings and cancel. |
| Staff on web (phase 3) | Invite members and manage booking eligibility, publish or change dated sessions, set session capacity, view rosters, and record attendance. |

Use the same timetable and booking data across web and mobile. Show session changes or cancellations in the member’s booking view. Agree how staff will contact affected members during the pilot.

## Additional product scope beyond the booking pilot

- A waitlist and automated reminders once the gym’s cancellation and release rules are clear.
- Membership checkout, recurring billing, and self-service plan changes as part of the [planned replacement](migration.md).
- Digital check-in, personal training appointments, workout plans, and progress tracking as described in the [requirements](../requirements.md).

## Checks as each workflow becomes available

- A visitor can find the gym’s hours, location, and joining route on a phone.
- Staff can invite a member, publish a session, and see the roster update after a member books.
- A member can book on one platform and see or cancel that booking on the other, subject to the gym’s cancellation policy.
- When two members request the last space, exactly one receives a confirmed booking. Repeating a request leaves a single booking.
- Staff can cancel a session, see who was booked, and record attendance for sessions that go ahead. Members see cancelled sessions in their bookings.
- A member can see only their own bookings and cannot access staff controls. Public, booking, and staff workflows support keyboard use where applicable and present clear error and status text.

During the pilot, track completed bookings, the share members complete without staff help, and common reasons members contact the front desk. Set targets after measuring the current process.
