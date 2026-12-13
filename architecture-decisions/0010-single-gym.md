# ADR-0010 — Build a bespoke platform for one gym

**Accepted** · 13 December 2026

## Context

Gym One operates one site. The owner intends to use this work to demonstrate the software to future independent clients.

## Decision and rationale

Choose option A. Configure one gym and enforce permissions at that site. This keeps booking, entry and staff administration aligned with current operations.

## Alternatives and trade-offs

Multiple branches would support different schedules and membership coverage but add configuration and testing before a second site exists.

A shared commercial platform would centralise releases across gyms but requires tenant isolation, provisioning and billing.

## Consequences

Defer [APP-010](../requirements.md#preferences-security-and-operations). Demonstrate with fictional data and isolated integrations. Keep licensing and distribution rights under review, including [Duende eligibility](../technology-planning.md#product-licensing-and-deployment-decisions).

## Review triggers

For another branch, revisit location rules. Before licensing to another business, compare isolated installations with shared tenancy and verify third-party rights for that distribution model.
