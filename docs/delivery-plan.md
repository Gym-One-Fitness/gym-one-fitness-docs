# Delivery plan

## Delivery phases

The sequence is agreed. Dates and detailed pilot scope remain open. The checks below are proposed ways to verify each phase.

| Phase | Delivery | Example exit check |
| --- | --- | --- |
| 1 | Shared API, authentication and database foundations | Mobile and web use the same fictional accounts. Permissions hold across clients. |
| 2 | Customer mobile app and essential web administration | An administrator onboards staff and trainers, sets memberships, services and availability, and sees an eligible mobile booking on the web roster. |
| 3 | Staff and trainer portals | Reception manages visits and bookings. Trainers schedule sessions and assign programmes within their permissions. |
| 4 | Public website replacement | Approved content and redirects work on the main domain. Sign-in, existing portal paths and app links still work. |
| 5 | Full customer web portal | Customers can see and change their own bookings across devices and review permitted progress and wellness records. |
| 6 | Advanced analytics, reporting and business management | Authorised users can reconcile reports with underlying records while respecting location and role limits. |

See the [web application plan](../web-application.md) and [rollout rationale](../architecture-decisions/0003-operational-rollout.md). Confirm the pilot workflow with the gym before phase 2.

Use the [migration plan](migration.md) alongside these phases. Confirm the staff system, GoCardless account permissions and scanner compatibility during discovery. Rehearse the handover before replacing any live workflow.

## Questions for discovery

| Confirm with the gym | Proposed starting point |
| --- | --- |
| What can members book today? Who controls the schedule, capacity, booking windows, cancellations, and no-shows? | Pilot one type of scheduled group session. If the gym runs open-floor access only, revise the MVP around joining, opening hours, and member access. |
| What system owns memberships and the timetable? Can it support an integration or export? | Allow self-registration without a membership. If no integration is available, consider staff verification when customers link existing memberships. |
| Who can book, how does staff verify eligibility, and are there guest or age restrictions? | Give booking access to staff-approved members, with eligibility enforced by the backend. |
| Who handles changes and member support? What happens when a session is cancelled? | Give staff a roster and agree a contact process for the pilot. |
| Which devices and distribution route should the pilot support? | Test iOS and Android with the pilot group and confirm browsers for web administration. |
| Who supplies and approves the site content, brand assets, and member notices? | Start from gym-approved hours, location, membership copy, photos, and contact details. |

Record the decision, owner, and affected scope for each answer. Fit the backlog to the gym’s actual workflow before committing to launch dates or vendors.

## Proposed first backlog

1. Walk through onboarding, booking, cancellation, full sessions and attendance with gym staff. Establish which systems own memberships and scheduling.
2. Capture booking rules and cancellation examples. Agree who contacts affected customers.
3. Sketch mobile booking screens and web onboarding, publishing and roster workflows.
4. Plan test environments, fictional accounts, first administrator setup and membership linking.
5. Define the [shared contracts](../contracts/README.md) and verify the [booking pilot](product-brief.md) across devices.
