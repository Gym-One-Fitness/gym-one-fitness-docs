# Gym One Fitness — Technology Planning

**Agreed decisions** include the mobile and web stacks, API framework and sign-in architecture.
Last updated: 25 December 2026

## Current direction

The API will use **ASP.NET Core with C# and Duende IdentityServer**, as requested by the user. Community Edition is the intended licence, subject to eligibility confirmation and approval for the actual deployment. Compatible versions remain to be selected.

The iOS and Android app will use **React Native, Expo, TypeScript and Expo Router**. Mobile and web will use **OpenID Connect (OIDC)** through Duende IdentityServer so both clients can offer external sign-in through one integration.

## Backend and identity direction

| Layer | Choice or proposal | Responsibility |
| --- | --- | --- |
| API framework | ASP.NET Core — agreed | Provide the shared API for mobile and web clients, including workouts, memberships, bookings, progress and administration. |
| Backend language | C# | Implement the ASP.NET Core API and identity integration. |
| Identity protocol service | Duende IdentityServer — agreed; Community Edition intended | Provide OpenID Connect and OAuth-based sign-in and token issuance for registered clients. |
| Account management and user store | ASP.NET Core Identity with PostgreSQL | Manage accounts, credentials, recovery and roles in `gym_one_identity`, integrated with IdentityServer. |
| API authorisation | ASP.NET Core policies and resource-level checks — agreed | Enforce customer, personal trainer, staff and administrator permissions, including ownership and trainer-to-customer access rules. |

The [authentication and security requirements](authentication-and-security.md) define sign-in, membership linking, MFA, recovery, token lifetimes, device controls, access rules and acceptance checks.

Mobile uses the system browser and authorisation code flow with PKCE. Both clients use Duende for email and password, Google and Apple sign-in. The API validates JWT access tokens and checks current permissions on each resource. The [Next.js web backend](architecture-decisions/0016-browser-sessions.md) uses a separate confidential client registration and keeps tokens server-side. Apply [scoped permissions](architecture-decisions/0017-permissions.md) in the API.

### Product, licensing and deployment decisions

Use supported, compatible releases of ASP.NET Core and [Duende IdentityServer](https://docs.duendesoftware.com/identityserver/).

The user states that the operating organisation's annual revenue will remain below 100,000 (currency not specified). [Community Edition](https://duendesoftware.com/products/communityedition) is the intended production licence. Revenue alone does not establish eligibility: confirm the capital threshold, organisation and deployment model, including own-use versus end-customer or redistribution restrictions, and obtain the licence approval and key before production. No application or approval has been completed in this workspace.

Duende describes Community Edition as mostly equivalent to Standard, excluding the SCIM server in Duende User Management and providing community support. Check exact entitlements against the issued licence. The planned core needs are standards-based mobile/web sign-in, token issuance and API access. Account registration, recovery, MFA and role administration still require a user-management integration and configured workflows; gym-specific permissions and screens remain application work.

Development and Test use [Duende's non-production terms](architecture-decisions/0004-shared-identity.md). Keep the API and identity hosts separate. Test requires protected signing material and persistent Data Protection keys. Verify key storage, rotation and monitoring before admitting testers.

### Business API and integrations

Adopt a [modular monolith](architecture-decisions/0005-modular-api.md) with vertical slices, a shared relational database with module schemas, versioned REST and JSON, OpenAPI and background processing. Use [PostgreSQL, EF Core and Npgsql](architecture-decisions/0012-persistence.md) for business data.

Build for [one gym](architecture-decisions/0010-single-gym.md). Follow the [.NET engineering guide](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/main/docs) for module boundaries, direct command and query handlers, Minimal APIs, OpenAPI, caching, testing and release standards. Use a separate .NET Worker Service. Evaluate Hangfire against storage compatibility, licensing and cost before adoption.

[Replace ClubLink and its underlying management system](architecture-decisions/0006-platform-migration.md) through a dedicated migration tool. Retain [GoCardless for recurring payments](architecture-decisions/0007-recurring-payments.md) and [mobile QR presentation to a scanner](architecture-decisions/0008-qr-check-in.md). Verify access and hardware assumptions against the [migration plan](docs/migration.md).

## Mobile frontend

| Layer | Agreed direction | Reason and boundaries |
| --- | --- | --- |
| Mobile interface | React Native | Share substantial application code across iOS and Android while allowing platform-specific behaviour. Both platforms still need separate testing and release builds. |
| Framework and navigation | Expo development builds and Expo Router | Test sign-in redirects, deep links, gym entry, payments and health integrations on iOS and Android. |
| Language | TypeScript | Use explicit models for accounts, workouts and bookings and share suitable types with the web client. Compile-time types do not replace runtime validation or backend permissions. |
| Styling | NativeWind and reusable gym components | Share accessible controls, typography and light and dark themes. |
| State | React hooks, Zustand and TanStack Query | Use hooks for local controls, Zustand for shared client state and TanStack Query for server data. |
| Offline data | SQLite through `expo-sqlite` with SQLCipher | Persist saved plans and queued workout entries. Design synchronisation, conflict resolution, account isolation and encryption key management separately. |
| Authentication | Expo AuthSession, SecureStore and LocalAuthentication | Use the system browser for OIDC, store refresh tokens securely and offer optional biometric unlocking. |

Introduce supporting tools as needed. The plan includes Fetch for API calls, React Hook Form and Zod for forms, Reanimated for motion, Expo Notifications for reminders, Jest and React Native Testing Library for automated checks, Maestro for end-to-end tests and EAS for builds and distribution.

React Native's [getting-started documentation](https://reactnative.dev/docs/environment-setup) recommends using a framework for new apps and describes Expo as an option. React Native also documents [TypeScript support](https://reactnative.dev/docs/typescript). Expo's [SQLite library](https://docs.expo.dev/versions/latest/sdk/sqlite/) provides persistent local storage; it does not by itself implement the app's synchronisation rules.

## Fit with the requirements

- Authentication and role-specific screens can be built in the client, but trusted authorisation must be enforced by backend services.
- Workout planning, logging, bookings, profiles and leaderboards are a suitable interface workload for this proposal. Leaderboard scoring and booking capacity must also be validated by trusted services.
- Offline workout logging needs local persistence, an upload queue, duplicate prevention and explicit conflict rules. Server-dependent actions must retain the confirmation rules in the requirements.
- Accessibility needs deliberate screen design and testing with VoiceOver and TalkBack. Framework choice alone does not satisfy the accessibility requirements.
- A prototype should verify workout logging with large text and a screen reader, offline logging and reconnection, and the chosen check-in integration before broad implementation.

## Web frontend

Build one dedicated web application in `gym-one-fitness-web`. The [web plan](web-application.md) maps the five areas and the [decision records](architecture-decisions/README.md) explain the trade-offs.

| Responsibility | Agreed choice |
| --- | --- |
| Framework and routing | Next.js App Router, React and TypeScript |
| Styling, components and icons | Tailwind CSS, shadcn/ui and Lucide |
| Client and server state | Zustand for shared UI state and TanStack Query for API data |
| Forms and validation | React Hook Form and Zod |
| Tables and charts | TanStack Table and Recharts |
| Authentication | Duende IdentityServer over OIDC with a separate web client |
| Testing | Vitest, React Testing Library and Playwright |

Share generated TypeScript API clients, schemas, portable business logic and design tokens with mobile where practical. Maintain browser-specific layouts and accessible controls. The ASP.NET Core API owns business rules and access decisions.

## Distribution and hosting

The mobile app is built into iOS and Android binaries and distributed through the relevant app stores; the native interface runs on users' devices. Expo documents [cloud and local production builds](https://docs.expo.dev/deploy/build-project/).

Develop locally. [Foundation Test](docs/staging.md) uses a dedicated Railway Hobby workspace in Amsterdam for Next.js, ASP.NET Core, Duende, the worker and PostgreSQL. Store [encrypted web sessions](architecture-decisions/0016-browser-sessions.md) separately from identity and business data. Request [Test backups](architecture-decisions/0019-test-recovery.md) manually. Production hosting, media storage, cost, privacy and operational requirements remain open.

## Next decisions

1. Define how customers link existing memberships after registration and how blood work results reach the correct customer within the four-role model.
2. Confirm Community Edition eligibility for the deployment, obtain production licence approval and choose signing-key management.
3. Prove the shared transaction across booking and credit contexts. Measure Test usage and assess Production hosting independently.
4. Confirm the staff platform and permitted exports, GoCardless account control and scanner compatibility.
5. Verify session expiry, revocation, outage handling and browser isolation while the portals coexist with the existing site.

Remaining library choices, deployment providers and exact package versions remain open. Select compatible supported versions when implementation begins.
