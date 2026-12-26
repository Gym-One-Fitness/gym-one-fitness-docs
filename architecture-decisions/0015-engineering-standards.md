# ADR-0015 — Automate architecture, compatibility and release checks

**Accepted** · 13 December 2026

## Context

One team must protect financial records, member privacy and installed mobile clients while changing a shared API.

## Decision and rationale

Adopt the [development standards](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/main/docs/development.md) for C#, automated tests, reviewed changes, GitHub Actions, Docker builds, [Test](0018-test-environment.md) and controlled releases.

## Alternatives and trade-offs

Manual review alone has lower setup costs but can miss cross-module dependencies and breaking schema changes.

End-to-end tests alone exercise real journeys but make transaction races and partial failures difficult to isolate. Combine them with focused tests against PostgreSQL and the HTTP host.

## Consequences

Configure branch protection and required checks during implementation. Verify that a forbidden dependency, incompatible contract and failed migration each block release.

See the [engineering quality guide](../docs/engineering-quality.md) for the agreed implementation and review process, current coverage and outstanding controls.

## Review triggers

Review the test mix and deployment controls when incidents escape checks or feedback time impedes delivery.
