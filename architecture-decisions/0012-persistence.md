# ADR-0012 — Use PostgreSQL with EF Core and Npgsql for business data

**Accepted** · 13 December 2026

## Context

One booking may reserve a place and consume a credit owned by another module. Retries must preserve both outcomes.

## Decision and rationale

Use one PostgreSQL business database. Give each module its own schema, DbContext and migrations. Enlist participating contexts in a common transaction and commit the outbox event with the change.

## Alternatives and trade-offs

One shared DbContext simplifies transactions but exposes every module’s tables to unrelated workflows.

Separate databases improve isolation but require coordination and recovery across stores for ordinary bookings.

## Consequences

Run the [concurrency and rollback proof](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/docs/persistence.md#booking-proof-of-concept) before wider adoption. Keep remote calls outside the transaction. See the separate [identity store layout](../database/schemas/identity.md) and [cloud trial proposal](0009-cloud-hosting.md).

## Review triggers

Revisit if the proof fails, measured contention threatens check-in or stronger isolation is required.
