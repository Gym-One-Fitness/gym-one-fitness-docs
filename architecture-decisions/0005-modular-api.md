# ADR-0005 — Modular ASP.NET Core API

**Accepted** · 13 December 2026

## Context

Mobile and web share [booking, membership and payment rules](../requirements.md#shared-requirements). Reserving the last place and spending a session credit must succeed together. A small team needs to operate the system throughout the gym’s transition.

## Decision and rationale

Deploy the business API as a modular monolith in C# and ASP.NET Core. Keep [IdentityServer](0004-shared-identity.md) as a separate application in the same repository. Hosting can be shared. Group each module’s code by use case (vertical slices) and keep business rules independent of framework and provider code (Clean Architecture).

Each module owns its records, migrations and public operations. Use a shared relational database with a schema per business module. Coordinate changes through module interfaces. Keep provider calls outside database transactions. Use versioned REST and JSON contracts described in OpenAPI for both clients.

## Alternatives and trade-offs

| Approach | Benefit | Cost and judgement |
| --- | --- | --- |
| Modular monolith | One business deployment and local transactions | Modules release together. Enforce boundaries with architecture tests. |
| Shared technical layers | Quick to start | Changes to one workflow span unrelated services and shared data access. |
| Microservices | Independent releases and scaling | Distributed consistency and operations cost more than the current workload justifies. |

## Consequences

Keep provider adapters, background workers and [migration tools](0006-platform-migration.md) separate from domain logic. Verify the [module boundaries](../docs/architecture.md#api-modules) with a concurrent booking test, an interrupted notification and a retry from an older supported client.

## Review triggers

Revisit individual service boundaries if independent scaling, release schedules or isolation requirements justify the operational cost.
