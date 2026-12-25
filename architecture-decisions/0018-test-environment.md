# ADR-0018 — Run Foundation Test in a dedicated Railway workspace

**Accepted** · 25 December 2026 · [Docs #7](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/7) · [SEC-006, SEC-012 and SEC-014](../authentication-and-security.md#data-protection-and-operations)

## Context

The team needs one shared environment for internal mobile builds, browser sign-in and recovery with fictional data. The owner wants to limit cost without risking the shutdown of another project.

## Decision and rationale

Develop locally with Docker and device builds. Test and Production are the only permanent hosted environments. For each application repository, promote an approved `test` revision to Test. Older references to staging mean Test. Reserve `main` for Production under the [release policy](../docs/release-manifests.md). Docs publishes from `main` without deploying services.

Use a dedicated Railway Hobby workspace in Amsterdam for Test. Retain Next.js, the separate [API and identity hosts](0005-modular-api.md), [worker](0014-worker.md) and one private PostgreSQL instance with distinct business, identity and [session](0016-browser-sessions.md) databases. This keeps independent releases and limits each process's credentials. Use Railway HTTPS domains so the existing gym site and DNS stay untouched.

The project owner is the sole operator, including account recovery, costs and incident response. Require MFA for administration. Set a USD 10 monthly target and usage alert and a USD 15 workspace compute limit. [The runbook](../docs/staging.md) lists the checks required before spending. A limit can stop every service in that workspace.

## Alternatives and trade-offs

The earlier Vercel split adds a provider boundary and unresolved [Hobby commercial use restrictions](https://vercel.com/legal/terms). A consolidated backend would share credentials and failure modes without proven savings. [Azure](0009-cloud-hosting.md) remains a Production proposal. Temporary recovery targets avoid paying for another permanent environment.

Allow public HTTPS access to sign-in and require authentication and server-side permission checks for private operations. This supports mobile networks and system browsers without fixed IP lists or a VPN. Public endpoints attract unwanted traffic: require rate limits, login protections, disabled public registration, redacted logs and a tested way to close access. Keep data stores and worker private.

## Consequences and review triggers

Follow [manual recovery](0019-test-recovery.md). Revisit the plan before provisioning if workspace eligibility, regional processing, isolation, operator recovery or cost controls fail. Review after a week of measured usage, on abuse or before accepting live traffic. No Production provider, budget or deployment is approved here.
