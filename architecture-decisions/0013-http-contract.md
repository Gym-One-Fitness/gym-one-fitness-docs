# ADR-0013 — Use Minimal APIs and versioned OpenAPI contracts

**Accepted** · 13 December 2026

## Context

Web and installed mobile clients release independently and must interpret the same failures and retry outcomes.

## Decision and rationale

Use ASP.NET Core Minimal APIs, versioned JSON resources, explicit mapping, FluentValidation and RFC 9457 Problem Details. Generate both TypeScript clients from OpenAPI. Expose reference documentation with Scalar.

## Alternatives and trade-offs

Controllers provide familiar conventions but add a separate grouping layer where endpoints already live beside their handlers.

Handwritten clients allow bespoke interfaces but increase the risk of drift between applications.

## Consequences

Check [shared contracts](../contracts/README.md) for breaking changes. Test stable error codes and repeat-sensitive commands with older supported clients.

## Review triggers

Revisit versioning when compatibility can no longer be preserved through additive changes.
