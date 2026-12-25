# ADR-0004 — Shared identity and API authorisation

**Accepted** · 13 December 2026

## Context

Both clients need a stable account across sign-in methods. Staff can administer bookings without permission to read a customer’s medical reports.

## Decision and rationale

Use Duende IdentityServer with ASP.NET Core Identity, separate OIDC registrations for mobile and web, and the shared C# ASP.NET Core API. Centralise sign-in and recovery. Check the current role, location, assignment, ownership and sharing permissions at the API. A portal path or invitation alone grants no operational access.

## Alternatives and trade-offs

| Option | Benefit | Cost and judgement |
| --- | --- | --- |
| Duende and ASP.NET Core Identity | Common sign-in and external providers across clients | Requires licensing, keys and session management. Shared identity justifies that work subject to licence confirmation. |
| ASP.NET Core Identity endpoints alone | Fewer initial components | Additional work to provide the chosen OIDC authority across clients. |
| Independent identity per portal | Each area can evolve in isolation | Duplicates account linking and revocation and risks conflicting permissions. |

## Consequences and review

**25 December 2026 — licensing.** Run Duende without a licence key in local Development and [Test](0018-test-environment.md) under its [non-production terms](https://docs.duendesoftware.com/general/licensing/). Keep all production traffic out. Before any live use the owner must check the organisation, revenue, capital and deployment model, apply for [Community Edition](https://duendesoftware.com/products/communityedition) and obtain approval and a valid key. If ineligible, hold release for a costed decision on licensing or an alternative.

Verify [MFA, revocation and health access](../authentication-and-security.md#acceptance-checks) across portal boundaries. See [web sessions](0016-browser-sessions.md) and [scoped permissions](0017-permissions.md) for subsequent decisions. Revisit the implementation if production licensing or operating costs prove unsuitable.
