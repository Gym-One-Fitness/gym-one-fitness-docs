# ADR-0016 — Keep web tokens on the Next.js server

**Accepted** · 13 December 2026 · Refines [ADR-0004](0004-shared-identity.md)

## Context

The first web users administer staff accounts. Later, reception staff will share devices and customers will use private records. The [current site and new portals](0002-domains-and-portals.md) may coexist during the transition. Paths alone cannot isolate scripts running on the same origin.

## Decision and rationale

Use Next.js as a Backend for Frontend (BFF). The browser holds an opaque session cookie. Next.js acts as a confidential OIDC client, stores tokens on the server and calls approved API operations on behalf of the signed-in person. The API still validates a user access token and checks current permissions on every request. Mobile keeps its separate public registration and system-browser flow.

| Boundary | Required behaviour |
| --- | --- |
| Browser to Next.js | Use a host-only, Secure, HttpOnly session cookie with an explicit SameSite policy compatible with the verified callback. Rotate the session identifier after sign-in and privilege changes. Keep tokens out of browser storage, bundles, page data and URLs. |
| Sign-in and sign-out | Use authorisation code with PKCE, registered exact redirects, state and nonce checks, trusted issuer and allowlisted return paths. Reject expired or reused callbacks. Clear both local and server sessions on logout and revoke the applicable credentials. |
| Browser writes | Use non-GET operations, verify anti-CSRF tokens and validate the request origin. Reject missing or invalid proof. Restrict cross-origin access. Apply a restrictive Content Security Policy and limit third-party scripts. |
| Server to API | Map each allowed route and method explicitly. Derive the caller from the server session. Do not proxy arbitrary destinations or forward caller-supplied credentials. Serialise token refresh per session across instances. |
| Private pages | Disable shared caching and static generation of personal content. Clear private client state on lock, account switch and logout. Revalidate on browser history restoration. Never serve a previous user’s details while loading. |

## Alternatives and trade-offs

- A browser OAuth client reduces server session storage but exposes tokens to browser code and complicates revocation across shared devices.
- A separate gateway could centralise sessions but adds another deployment. Next.js already serves every portal.
- Separate portal origins increase isolation and add routing and callback work. Retain the planned URLs subject to the review below.

## Consequences and review

Before serving privileged traffic, inventory scripts, legacy pages, service workers, cookies, redirects and caches on the shared origin. Demonstrate that the legacy site cannot receive session credentials or operate privileged routes. If isolation cannot be established, use an isolated trusted origin before enabling privileged access and update ADR-0002. Record the outcome and exact registered addresses. No production hostname change is approved here.

**25 December 2026 — session storage.** Use PostgreSQL with a separate `gym_one_sessions` database and web-only runtime role. Encrypt session contents with a key kept outside PostgreSQL. This reuses the [Test instance](0018-test-environment.md), allows shared revocation across restarts and avoids a Redis service. In-memory storage loses sessions on restart and cannot reliably coordinate concurrent refresh. Revisit Redis if measured contention warrants it.

Serialise refresh across instances, expire and purge sessions, and enforce [session limits](../authentication-and-security.md#sessions-and-devices) even after refresh. On a failed read, decryption or revocation check, withhold private content and API calls. Clear local private state. After [recovery](0019-test-recovery.md), require fresh sign-in. Check callback failures, cross-site writes, concurrent refresh, idle expiry and navigation after logout before opening the first portal.

References include the OWASP guidance on [sessions](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) and [cross-site request forgery](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).
