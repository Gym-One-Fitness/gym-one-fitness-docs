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

**25 December 2026 — Foundation.** [API #10](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/10) uses a .NET background service with PostgreSQL polling, leases and deduplication. Measure its idle cost in [Test](0018-test-environment.md); polling can keep services awake. Test a crash before acknowledgement. The earlier Hangfire preference remains subject to a separate evaluation of licensing, PostgreSQL compatibility, maintenance and cost.

Keep business work in this private worker. Consider scheduled jobs for independent infrastructure exports only if Production needs them. [Test snapshots](0019-test-recovery.md) use Railway's manual control. No cron service, broker or scheduler purchase is required for this proof.

## Review triggers

Revisit scheduling and cache infrastructure if job lag, repeated failures or multiple instances require coordination.
