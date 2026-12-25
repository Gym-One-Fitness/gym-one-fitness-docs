# Identity store

[Database guide](../README.md) · AUTH-001 · AUTH-006 · AUTH-014 · APP-005 · APP-006

The Foundation authority uses a separate PostgreSQL database named `gym_one_identity`. The [two identity migrations](../migrations.md#foundation-baseline) cover `identity` and `operational`. The [identity host](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/src/Hosts/GymOneFitness.IdentityServer/Program.cs) builds clients and resources in memory from configuration. A `configuration` schema remains optional. The diagram below includes future sign-in methods and session features. Business table defaults do not apply.

| Schema | Framework entities | Required behaviour |
| --- | --- | --- |
| `identity` | Users, roles, user roles, user claims, role claims, logins and tokens | Stable user key, unique normalised login, unique provider and provider key, unique user-role pair. Keep credentials, MFA and recovery here. |
| `configuration` | Clients, redirects, scopes, resources and grants configuration | Optional if configuration lives in code. Distinguish mobile and web clients. Keep secret material out of source control. |
| `operational` | Persisted grants, refresh token state and server-side sessions where enabled | Track subject, client, expiry, consumption and revocation. Index active sessions by subject and expired records for cleanup. |

```mermaid
erDiagram
    ACCOUNT ||--o{ EXTERNAL_LOGIN : links
    ACCOUNT ||--o{ USER_ROLE : receives
    ROLE ||--o{ USER_ROLE : grants
    ACCOUNT ||--o{ SESSION : starts
    ACCOUNT ||--o| BUSINESS_USER : identifies
```

## Account linkage

The optional fictional seed creates one verified `Customer` with subject `fictional-foundation-user`. The [business seeder](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/README.md#users-persistence-foundation) uses that subject and the configured issuer to create the matching [user](users.md). The API returns the business ID, never the Identity login. The wider lifecycle below is planned.

Use a stable issuer and subject pair across the registered clients. Confirm the same person resolves to one business account across email, Apple and Google. Map the verified identity to [users.users](users.md) with a unique pair of text fields. Never join on email or create cross-database foreign keys.

Self-registration creates a customer account without membership. Issue privileged grants only after verified invitation acceptance and MFA. Keep effective role assignments in Identity. Business profiles describe employment and authorised relationships. Check current access on each operation. Revocation must apply even when an older access token remains valid.

## Failure tests

Retry provisioning after an interruption between stores. Resolve the same subject without another profile. Test a revoked refresh session, an invitation accepted twice and a matching email from an unlinked provider. Follow the [session and recovery policy](../../authentication-and-security.md) for lifetimes and fresh verification.
