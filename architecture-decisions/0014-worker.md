# ADR-0014 — Process durable jobs in a dedicated .NET worker

**Accepted** · 13 December 2026

## Context

Member requests must survive notification failures and worker restarts.

## Decision and rationale

Run a separate Worker Service for durable jobs and outbox delivery. Start with in-memory caching for repeatable reads. Keep capacity, eligibility and payment decisions authoritative.

## Alternatives and trade-offs

Running jobs inside the API reduces deployment work but couples job lifetime and capacity to HTTP traffic.

A separate broker or distributed cache offers coordination at the cost of more infrastructure. Defer until measured demand warrants it.

## Consequences

Include worker compute and restart behaviour in the [hosting evaluation](0009-cloud-hosting.md). Hangfire is preferred pending licensing, PostgreSQL compatibility and cost checks. Test a crash after delivery and before acknowledgement.

## Review triggers

Revisit scheduling and cache infrastructure if job lag, repeated failures or multiple instances require coordination.
