# Release checklist — <release or feature>

Use with a [release-candidate ticket](release-candidate-ticket.md) and [Test deployment record](test-deployment-record.md). Tailor the checks to the release’s observable risks. Do not mark a check passed because it is planned, because a build succeeded or because a related ticket passed locally.

## Evidence key

- **Local / CI** — command or hosted run, exact revision and result.
- **Test** — observation against the deployed candidate, with deployment record.
- **Device** — named platform, build, device and accessibility settings.
- **Recovery** — isolated restore or rollback, with source preservation and measured outcome.
- **Unverified / Blocked** — not observed or not currently possible; record the reason and owner.

## Candidate and scope

- [ ] Included tickets, exclusions and known limitations are listed on the release-candidate ticket.
- [ ] Each repository’s reviewed candidate SHA and required local / CI evidence are recorded.
- [ ] Supported client/API contract and schema revisions are compatible.
- [ ] Required independent reviews and branch checks are complete; no review waiver is inferred from this checklist.

## Test deployment and isolation

- [ ] The `dev` → `test` promotion and deployment record identify the exact candidate and artefacts.
- [ ] Migration histories, fictional control counts and configuration revisions are recorded.
- [ ] Untrusted builds cannot deploy or obtain protected credentials.
- [ ] Live payments, notifications, imports, entry hardware and production data remain disconnected.
- [ ] Worker and scheduler access is limited to the intended fictional work.
- [ ] A safe stop and compatible rollback path have been identified.

## Functional and security journeys

- [ ] The primary cross-repository user journey works against the integrated candidate.
- [ ] Record ownership, role boundaries and denied operations return the expected refusal without exposing private data.
- [ ] Concurrent operations, retries, duplicate deliveries and interrupted responses leave the intended state and side effects.
- [ ] Relevant migration, recovery, revocation and account-switch checks pass.
- [ ] Sensitive values are absent from responses, logs, notifications, caches and evidence.

## Accessibility and client verification

- [ ] Keyboard navigation, focus, labels, errors and retry states were exercised on the affected web journeys.
- [ ] Required iOS and Android builds, deep links, sign-in/cancellation and sign-out paths were exercised where applicable.
- [ ] Required large-text, screen-reader and narrow-layout observations were recorded with actual settings and results.
- [ ] Offline storage, reconnect, duplicate prevention and account isolation were exercised where applicable.

## Findings and re-testing

| Finding ticket | Severity | Fix integrated on `dev` | New candidate / deployment record | Affected checks repeated | Status / owner |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

- [ ] Every Test defect or material improvement has a ticket and owner.
- [ ] Fixes returned to `dev`; no direct patch was made on `test`.
- [ ] The updated candidate was re-promoted to `test` and affected checks repeated.
- [ ] Deferred findings have an explicit decision, owner and impact statement.

## Release decision and production boundary

- [ ] Final candidate SHA and deployment record are identified.
- [ ] Fixed, deferred and unresolved findings and remaining risks are recorded.
- [ ] Recovery and rollback evidence is complete or explicitly marked unverified.
- [ ] Candidate accepted / held / returned for fixes, with decision owner and date.
- [ ] Production `test` → `main` promotion, manifest pin and explicit owner approval are recorded separately if authorised.

A release-candidate decision is not production approval. The docs repository publishes from `main` and does not use this deployment checklist.
