# Architecture

See the [architecture decision records](../architecture-decisions/README.md) for alternatives and rationale.

## System boundaries

| Component | Responsibility |
| --- | --- |
| Web app | One Next.js app for the public site and four [role-specific portals](../web-application.md). Essential administration ships alongside mobile. |
| Mobile app | Member sign-in, timetable, booking, and upcoming bookings. |
| Shared backend | Identity integration, authorisation, session scheduling, and transaction-safe bookings. Both apps use the same API and booking rules. |
| Gym systems | Existing membership, scheduling, or payment records. Discovery determines which records stay there and which system owns updates. |

The [shared API](https://github.com/Gym-One-Fitness/gym-one-fitness-api) will use ASP.NET Core and Duende IdentityServer. See the [technology plan](../technology-planning.md) for authentication, offline synchronisation and hosting decisions.

## Working domain model

- **Account and member access** link a sign-in identity to gym membership and booking eligibility. Staff permissions are granted separately.
- **Session** represents a dated occurrence with a start, end, capacity, and publication or cancellation status.
- **Booking** links one account to one session and records confirmation or cancellation. Staff can record attendance from the roster.

Store session start and end as UTC instants, with the gym’s confirmed IANA timezone used for scheduling and display. Enforce eligibility, capacity, and duplicate protection on the server, including when requests arrive concurrently. Preserve a record of staff changes that affect member access, session capacity, or bookings.

## Implementation decisions for the first milestone

- Verify the selected clients against the shared API, including administrator onboarding and the mobile booking flow.
- Confirm who operates identity, application data, and hosting. Collect only member data required for the agreed workflows and decide how staff handle access changes and account removal.
- Agree development and pilot environments, and use fictional data in development. Store real credentials in the selected runtime’s secret store.
- Version the shared API contract in this project repository. Keep changes compatible with mobile versions active in the pilot and coordinate API changes with both app repositories.

The [API contract workspace](../contracts/README.md) lists the initial cross-client interactions.
