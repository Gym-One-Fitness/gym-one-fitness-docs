# Architecture

See the [architecture decision records](../architecture-decisions/README.md) for alternatives and rationale.

## System boundaries

Serve [one gym](../architecture-decisions/0010-single-gym.md). Resolve the configured site on the server. Follow the [API engineering guide](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/dev/docs) for the .NET solution layout, persistence, HTTP conventions and tests. The table describes the intended product. See the [Foundation handoff](foundation-readiness.md) for the current builds.

| Component | Responsibility |
| --- | --- |
| Web app | One Next.js app for the public site and four [role-specific portals](../web-application.md). Essential administration ships alongside mobile. |
| Mobile app | Member sign-in, encrypted offline workouts, progress, membership card and bookings. Confirm bookings and entry online. |
| Identity service | Duende IdentityServer and ASP.NET Core Identity manage sign-in and tokens. Keep credentials and grants separate from gym records. |
| Shared API | Apply current access checks, resolve account mappings and enforce scheduling, capacity and other business rules for both clients. |
| Worker | Deliver committed background work with bounded retries. The [first delivery exercise](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/10) uses only a fictional destination. |
| Existing management system | Owns each live workflow until its [migration checks](migration.md) pass and staff agree a handover. |
| External integrations | GoCardless processes recurring collections. A scanner reads the member’s mobile QR code. Adapters isolate both providers from business rules. |

## Foundation account request

The solid connections below describe the server components. Dashed connections show client integrations still to be delivered. The mobile and web previews currently run independently. [Foundation Test](staging.md) keeps the API, Duende IdentityServer, Next.js and worker in separate services. The [database layout](../database/architecture.md) separates identity, business and web session access. See the [technology plan](../technology-planning.md) for Production decisions.

```mermaid
flowchart LR
    Mobile[Expo app] -.->|System browser| Identity[Duende authority]
    Browser[Browser] -.->|Session cookie| Web[Next.js server]
    Web -.->|Confidential client| Identity
    Web -.->|Encrypted sessions| Sessions[(gym_one_sessions)]
    Identity -->|Credentials and grants| Accounts[(gym_one_identity)]
    Mobile -.->|Bearer access token| API[ASP.NET Core API]
    Web -.->|Bearer access token| API
    API -->|Discovery and signing keys| Identity
    API -->|Active user lookup| Business[(gym_one_fitness)]
```

1. **Establish identity.** The local authority supports a fictional Customer and separate mobile and web client registrations. The intended clients use authorisation code with PKCE. The [web backend](../architecture-decisions/0016-browser-sessions.md) keeps its credentials and tokens on the server.
2. **Authenticate the request.** The API validates the bearer access token, including its signature, issuer, audience, lifetime, subject and API scope. Invalid credentials produce `401` before the business lookup.
3. **Check access.** The [account endpoint](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/src/Hosts/GymOneFitness.Api/Features/GetCurrentAccount/GetCurrentAccountEndpoint.cs) requires the `Customer` role. The [Users handler](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/src/Modules/GymOneFitness.Users/Features/GetCurrentAccount/GetCurrentAccountHandler.cs) looks up the verified issuer and subject in `users.users`. A missing role, absent mapping or suspended user gives the same `403`.
4. **Return the minimum.** Success returns only the business UUID as `accountId`. The [contract](../contracts/README.md#foundation-account-read) forbids caching all three responses. The ID confers no membership, staff grant or access to another record. The wider [permission catalogue](../permissions.md) describes separate checks as other operations arrive.

## API modules

The [modular API](../architecture-decisions/0005-modular-api.md) groups operations by business capability. Introduce modules as their workflows ship.

| Module | Owns |
| --- | --- |
| Facilities | Calculates the gym’s local date using the configured time zone. Facility configuration, equipment and maintenance follow later. |
| Users and Workforce | The Users module resolves the current account. Profiles, invitations, staff roles and trainer assignments follow later. IdentityServer handles sign-in. |
| Memberships | Plans, lifecycle, entitlement and credit balances. Registration alone gives no membership. |
| Access Control | QR and staff-assisted entry, attendance and occupancy by location. |
| Services and Bookings | Services defines offerings and resource needs. Bookings owns availability, reservations and cancellations across those services. |
| Payments | Provider references, transactions, adjustments and reconciliation. |
| Workouts and Coaching | Plans, assigned programmes and synchronised workout records. |
| Health Records | Protected reports and their access history, separate from appointment details. |
| Progress and Nutrition | Measurements, goals, diaries and sharing choices. |
| Notifications, Messaging and Support | Delivery preferences, private conversations and support requests with separate visibility rules. |
| Community, Gamification and Commerce | Audience controls, challenges, rewards and orders. |
| Audit, Infrastructure, Migration and Reporting | Security history, reliable delivery, import mappings and derived reports. See the [schema catalogue](../database/README.md#schema-catalogue) for proposed boundaries. |

For a prepaid booking, reserve capacity, deduct the eligible credit and save the confirmation and a pending notification in one transaction. A background worker delivers the notification from this outbox. A retry returns the original result. For external payments, track pending reservations and reconcile provider outcomes outside the transaction.

Keep integration adapters for GoCardless, scanners, email and push delivery separate from business rules. Place the .NET migration tool under `tools/` in the API repository. Only that tool needs legacy import formats.

## Working domain model

- **Account and member access** link a sign-in identity to gym membership and booking eligibility. Staff permissions are granted separately.
- **Session** represents a dated occurrence with a start, end, capacity, and publication or cancellation status.
- **Booking** links one account to one session and records confirmation or cancellation. Staff can record attendance from the roster.

Store session start and end as UTC instants, with the gym’s confirmed IANA time zone used for scheduling and display. Enforce eligibility, capacity and duplicate protection on the server, including when requests arrive concurrently. Preserve a record of staff changes that affect member access, session capacity or bookings.

## From Foundation to the booking pilot

- First verify the [same fictional account on all three clients](foundation-readiness.md#exit-evidence). Administrator onboarding and the mobile booking flow belong to [later milestones](delivery-plan.md#internal-milestones).
- Confirm who operates identity, application data, and hosting. Collect only member data required for the agreed workflows and decide how staff handle access changes and account removal.
- Agree development and pilot environments, and use fictional data in development. Store real credentials in the selected runtime’s secret store.
- Version the shared API contract in this project repository. Keep changes compatible with mobile versions active in the pilot and coordinate API changes with both app repositories.

The [API contract workspace](../contracts/README.md) lists the initial cross-client interactions.
