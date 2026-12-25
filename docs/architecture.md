# Architecture

See the [architecture decision records](../architecture-decisions/README.md) for alternatives and rationale.

## System boundaries

Serve [one gym](../architecture-decisions/0010-single-gym.md). Resolve the configured site on the server. Follow the [API engineering guide](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/main/docs) for the .NET solution layout, persistence, HTTP conventions and tests.

| Component | Responsibility |
| --- | --- |
| Web app | One Next.js app for the public site and four [role-specific portals](../web-application.md). Essential administration ships alongside mobile. |
| Mobile app | Member sign-in, timetable, booking, and upcoming bookings. |
| Shared backend | Identity integration, authorisation, session scheduling, and transaction-safe bookings. Both apps use the same API and booking rules. |
| Existing management system | Owns each live workflow until its [migration checks](migration.md) pass. Gym One Fitness then takes over. |
| External integrations | GoCardless processes recurring collections. A scanner reads the member’s mobile QR code. Adapters isolate both providers from business rules. |

The [shared API](https://github.com/Gym-One-Fitness/gym-one-fitness-api) uses ASP.NET Core. [Foundation Test](staging.md) keeps the API, Duende IdentityServer, Next.js and worker in separate services. The [database layout](../database/architecture.md) separates identity, business and web session access. See the [technology plan](../technology-planning.md) for authentication, offline synchronisation and Production decisions.

## API modules

The [modular API](../architecture-decisions/0005-modular-api.md) groups operations by business capability. Introduce modules as their workflows ship.

| Module | Owns |
| --- | --- |
| Users and Workforce | Profiles, invitations, staff roles and trainer assignments. IdentityServer handles sign-in. |
| Memberships | Plans, lifecycle, entitlement and credit balances. Registration alone gives no membership. |
| Access Control | QR and staff-assisted entry, attendance and occupancy by location. |
| Services and Bookings | Services defines offerings and resource needs. Bookings owns availability, reservations and cancellations across those services. |
| Payments | Provider references, transactions, adjustments and reconciliation. |
| Workouts and Coaching | Plans, assigned programmes and synchronised workout records. |
| Health Records | Protected reports and their access history, separate from appointment details. |

For a prepaid booking, reserve capacity, deduct the eligible credit and save the confirmation and a pending notification in one transaction. A background worker delivers the notification from this outbox. A retry returns the original result. For external payments, track pending reservations and reconcile provider outcomes outside the transaction.

Keep integration adapters for GoCardless, scanners, email and push delivery separate from business rules. Place the .NET migration tool under `tools/` in the API repository. Only that tool needs legacy import formats.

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
