# Gym One Fitness — Technology Planning

Status: Backend direction agreed; remaining choices under discussion  
Last updated: 13 December 2026

## Current direction

The API will use **ASP.NET Core with C# and Duende IdentityServer**, as requested by the user. Community Edition is the intended licence, subject to eligibility confirmation and approval for the actual deployment. Compatible versions remain to be selected.

React Native is the user's proposed frontend technology for the mobile app. It is a candidate, not a final decision. The initial recommendation is **React Native with Expo and TypeScript**, subject to validating integrations and offline behaviour. No app has been scaffolded and no hosting provider has been selected.

## Backend and identity direction

| Layer | Choice or proposal | Responsibility |
| --- | --- | --- |
| API framework | ASP.NET Core — agreed | Provide the shared API for mobile and future web clients, including workouts, memberships, bookings, progress and administration. |
| Backend language | C# | Implement the ASP.NET Core API and identity integration. |
| Identity protocol service | Duende IdentityServer — agreed; Community Edition intended | Provide OpenID Connect and OAuth-based sign-in and token issuance for registered clients. |
| Account management and user store | ASP.NET Core Identity — proposed | Manage accounts, credentials, recovery and roles, integrated with IdentityServer. The user store and sign-in methods remain to be selected. |
| API authorisation | ASP.NET Core policies and resource-level checks — proposed | Enforce customer, personal trainer, staff and administrator permissions, including ownership and trainer-to-customer access rules. |

IdentityServer and the user account store have separate responsibilities. Duende documents [ASP.NET Core Identity integration](https://docs.duendesoftware.com/identityserver/identity/aspnet-identity/), which is the initial account-management proposal rather than an additional confirmed technology choice.

### Authentication and access baseline

- Use OpenID Connect with the authorisation code flow and PKCE for the mobile app, signing in through the system browser. Register it as a public client without an embedded client secret. This follows the [OAuth native-app guidance](https://www.rfc-editor.org/rfc/rfc8252).
- Keep long-lived credentials in platform-protected storage; do not use the workout database as token storage. Define token renewal, expiry, revocation and sign-out behaviour before implementation.
- The API validates access tokens, including issuer, audience, expiry and applicable permissions. An ID token is not the credential for calling the API.
- Enforce permissions on the server for each operation and resource. A trainer role alone must not grant access to every customer's records; customer assignments and ownership need checks as well.
- Keep role assignment restricted. Decide how access changes take effect for existing sessions and how offline uploads are handled after access is revoked.
- Plan separate client registrations and suitable session handling for the future web app. Its browser authentication architecture remains open.

### Product, licensing and deployment decisions

Use supported, compatible releases of ASP.NET Core and [Duende IdentityServer](https://docs.duendesoftware.com/identityserver/).

The user states that the operating organisation's annual revenue will remain below 100,000 (currency not specified). [Community Edition](https://duendesoftware.com/products/communityedition) is the intended production licence. Revenue alone does not establish eligibility: confirm the capital threshold, organisation and deployment model, including own-use versus end-customer or redistribution restrictions, and obtain the licence approval and key before production. No application or approval has been completed in this workspace.

Duende describes Community Edition as mostly equivalent to Standard, excluding the SCIM server in Duende User Management and providing community support. Check exact entitlements against the issued licence. The planned core needs are standards-based mobile/web sign-in, token issuance and API access. Account registration, recovery, MFA and role administration still require a user-management integration and configured workflows; gym-specific permissions and screens remain application work.

Whether the API and identity service run in separate deployments remains open. Database technology, persistence libraries, hosting, storage regions, backups, operational monitoring and signing-key management remain to be designed.

## Mobile frontend proposal

| Layer | Proposed choice | Reason and boundaries |
| --- | --- | --- |
| Mobile interface | React Native | Share substantial application code across iOS and Android while allowing platform-specific behaviour. Both platforms still need separate testing and release builds. |
| Framework and tooling | Expo | Provides a supported starting point for React Native, with routing and native libraries. Validate any gym-entry hardware, payments or health integrations before committing. |
| Language | TypeScript | Use explicit models for accounts, workouts and bookings and share suitable types with a future web client. Compile-time types do not replace runtime validation or backend permissions. |
| Offline data | Evaluate SQLite through `expo-sqlite` | Persist saved plans and queued workout entries on the device. Synchronisation, conflict resolution, account isolation and data protection require their own design. |

React Native's [getting-started documentation](https://reactnative.dev/docs/environment-setup) recommends using a framework for new apps and describes Expo as an option. React Native also documents [TypeScript support](https://reactnative.dev/docs/typescript). Expo's [SQLite library](https://docs.expo.dev/versions/latest/sdk/sqlite/) provides persistent local storage; it does not by itself implement the app's synchronisation rules.

## Fit with the requirements

- Authentication and role-specific screens can be built in the client, but trusted authorisation must be enforced by backend services.
- Workout planning, logging, bookings, profiles and leaderboards are a suitable interface workload for this proposal. Leaderboard scoring and booking capacity must also be validated by trusted services.
- Offline workout logging needs local persistence, an upload queue, duplicate prevention and explicit conflict rules. Server-dependent actions must retain the confirmation rules in the requirements.
- Accessibility needs deliberate screen design and testing with VoiceOver and TalkBack. Framework choice alone does not satisfy the accessibility requirements.
- A prototype should verify workout logging with large text and a screen reader, offline logging and reconnection, and the chosen check-in integration before broad implementation.

## Future web frontend

There are two viable directions to evaluate:

| Option | Benefit | Trade-off |
| --- | --- | --- |
| Expo web with React Native for Web | Reuse more mobile interface code alongside shared logic. Expo supports web and React Native for Web components. | Browser accessibility, desktop layouts, tables and native-only libraries still need deliberate adaptation and testing. |
| Separate React web app | Tailor navigation and larger-screen staff and admin interfaces to browser workflows. Share suitable types, validation and API code with mobile. | Maintain separate screen implementations and choose web tooling later. |

See [Expo's web documentation](https://docs.expo.dev/workflow/web/) for its cross-platform approach. A mobile React Native choice leaves both web options open. Do not assume complete interface reuse or decide the web framework solely to maximise shared code.

## Distribution and hosting

The mobile app is built into iOS and Android binaries and distributed through the relevant app stores; the native interface runs on users' devices. Expo documents [cloud and local production builds](https://docs.expo.dev/deploy/build-project/).

The ASP.NET Core API, IdentityServer service, databases, media and future web app need hosting decisions. Using Expo does not select their hosting or storage regions. Provider, cost, privacy and operational requirements remain to be evaluated.

## Next decisions

1. Agree whether React Native, Expo and TypeScript become the mobile baseline.
2. Confirm Community Edition eligibility for the deployment, obtain production licence approval and select the account-management approach.
3. Choose a database and hosting approach for ASP.NET Core and IdentityServer, considering privacy, bookings and offline synchronisation.
4. Identify any check-in hardware or existing gym systems that constrain integrations.
5. Compare web approaches once the larger-screen workflows are clearer.

Detailed library choices, deployment providers and exact versions remain open. Select compatible supported versions when implementation begins.
