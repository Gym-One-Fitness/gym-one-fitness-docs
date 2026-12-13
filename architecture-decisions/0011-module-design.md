# ADR-0011 — Use one library per module and direct command and query handlers

**Accepted** · 13 December 2026

## Context

The [modular API](0005-modular-api.md) needs enforceable boundaries without a large project graph.

## Decision and rationale

Group code by use case. Apply domain modelling to complex rules, split writes and reads logically on one store and inject handlers directly. Expose explicit public contracts for synchronous decisions and durable events for follow-up work.

## Alternatives and trade-offs

Separate projects for every layer strengthen compile-time isolation but multiply projects across modules.

A mediator can standardise dispatch but adds indirection. Use endpoint filters and decorators for common behaviours.

## Consequences

Follow the [module guide](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/main/docs/architecture.md). Verify dependencies with ArchUnitNET and test a representative membership transition through the API.

## Review triggers

Reconsider separate assemblies if architecture checks cannot prevent coupling or a module needs independent delivery.
