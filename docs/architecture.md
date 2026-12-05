# Architecture

## Proposed system boundaries

| Component | Responsibility |
| --- | --- |
| Web app | Public information, member self-service, and staff administration. |
| Mobile app | Member sign-in, timetable, booking, and upcoming bookings. |
| Shared backend | Identity integration, authorization, session scheduling, and transaction-safe bookings. Both apps use the same API and booking rules. |
| Gym systems | Existing membership, scheduling, or payment records. Discovery determines which records stay there and which system owns updates. |

Choose the backend repository placement with the stack. A backend shipped with the web app is one viable starting point, provided mobile accesses it through the same API contract. Record the decision once hosting and existing integrations are understood.

## Working domain model

- **Account and member access** link a sign-in identity to gym membership and booking eligibility. Staff permissions are granted separately.
- **Session** represents a dated occurrence with a start, end, capacity, and publication or cancellation status.
- **Booking** links one account to one session and records confirmation or cancellation. Staff can record attendance from the roster.

Store session start and end as UTC instants, with the gym’s confirmed IANA timezone used for scheduling and display. Enforce eligibility, capacity, and duplicate protection on the server, including when requests arrive concurrently. Preserve a record of staff changes that affect member access, session capacity, or bookings.

## Implementation decisions for the first milestone

- Choose web and mobile frameworks after confirming device support, team experience, and the pilot’s distribution needs.
- Confirm who operates identity, application data, and hosting. Collect only member data required for the agreed workflows and decide how staff handle access changes and account removal.
- Agree development and pilot environments, and use fictional data in development. Store real credentials in the selected runtime’s secret store.
- Version the shared API contract in this project repository. Keep changes compatible with mobile versions active in the pilot and coordinate API changes with both app repositories.

The [API contract workspace](../contracts/README.md) lists the initial cross-client interactions.
