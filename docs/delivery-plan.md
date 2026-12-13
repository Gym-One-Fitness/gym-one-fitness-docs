# Delivery plan

> This earlier booking pilot proposal includes web workflows for future reference. The [current requirements](../requirements.md) prioritise mobile. Pilot scope remains open.

## Questions for discovery

| Confirm with the gym | Proposed starting point |
| --- | --- |
| What can members book today? Who controls the schedule, capacity, booking windows, cancellations, and no-shows? | Pilot one type of scheduled group session. If the gym runs open-floor access only, revise the MVP around joining, opening hours, and member access. |
| What system owns memberships and the timetable? Can it support an integration or export? | Use the current systems as the source for existing records where practical. Start with staff-managed invitations if there is no suitable integration. |
| Who can book, how does staff verify eligibility, and are there guest or age restrictions? | Give booking access to staff-approved members, with eligibility enforced by the backend. |
| Who handles changes and member support? What happens when a session is cancelled? | Give staff a roster and agree a contact process for the pilot. |
| Which devices and distribution route should the pilot support? | Confirm phone platforms with the pilot group and keep booking available on mobile web. |
| Who supplies and approves the site content, brand assets, and member notices? | Start from gym-approved hours, location, membership copy, photos, and contact details. |

Record the decision, owner, and affected scope for each answer. Fit the backlog to the gym’s actual workflow before committing to launch dates or vendors.

## Milestones

| Milestone | Work | Exit check |
| --- | --- | --- |
| Discovery | Walk through a normal booking, a full session, a session cancellation, and member onboarding with staff. Check existing systems, device coverage, and content ownership. | Gym contact approves the pilot workflow and scope. |
| Foundations | Choose the client stacks and backend owner. Set up environments, a sign-in path, roles, seed data, and automated checks. Define the first API contract and the booking rules. | Both clients connect to a shared development environment using pilot fixtures. |
| First booking flow | Build staff session publishing, timetable browsing, one eligible member booking, and the staff roster. Add cancellation and attendance. | A booking created on one client is visible on the other and in the staff roster. Capacity and access checks pass. |
| Pilot | Add approved public content, test accessibility and supported devices, onboard a small member group, and review support cases and booking data. | Staff can operate the workflow and agree the changes needed before wider release. |

## First backlog

1. Document the current booking and membership flows and identify the source of truth for each.
2. Capture the booking and cancellation rules with concrete examples from the gym.
3. Sketch timetable, session detail, upcoming bookings, and staff roster screens.
4. Decide the identity and membership integration approach, and web and mobile stacks.
5. Define the shared API for sessions and bookings and use it to implement the first end-to-end flow.
