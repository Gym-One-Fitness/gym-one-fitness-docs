# Ticket testing and bundled Test verification

**Owner decision · 26 December 2026** · [Engineering quality](engineering-quality.md) · [Git workflow](git-workflow.md) · [Release manifests](release-manifests.md) · [Test plan](staging.md)

This document separates verification of an individual ticket from verification of a release candidate. It records the owner's decision that small tickets should not each require a deployment to Test. It does not create a deployment, change branch protection, replace independent review or waive any required check.

## Two levels of evidence

**Ticket-level testing** verifies one change against its acceptance criteria using evidence proportionate to its observable risks. A ticket can complete with local tests, CI, review and any required device or disposable-service checks. `In Testing` on a ticket means those checks are being performed on the delivered revision; it does not imply a hosted Test deployment.

**Release-level testing** verifies a coherent release candidate after its changes have been integrated on `dev`. The candidate is promoted to `test` in one reviewed promotion per deploying repository and deployed as a bundle. `In Testing` on the release candidate means this bundle is being exercised in Test. The release remains open until its required Test, device and recovery evidence is complete or explicitly deferred by the owner.

A ticket's local result must not be reported as Test evidence. A successful Test deployment must not be reported as evidence that every included ticket passed its own checks. Record the revision, environment and result separately.

## When a Test deployment is required

Use the table as the default decision guide. The release-candidate ticket may add checks, but must not silently remove a control required by an approved security, recovery or release policy.

| Change or evidence needed | Usual verification path |
| --- | --- |
| Documentation, links, examples or templates | Documentation suite, link inspection and review of the published GitHub rendering. No deployment. |
| Small isolated application change | Relevant local tests, required CI and independent review where required. Include failure and retry checks for the changed behaviour. |
| Shared API, schema, permission or background-work change | Disposable database/service tests and CI. Include it in the next relevant Test bundle; do not deploy solely because the ticket exists. |
| Hosted routing, TLS, secrets, OIDC callbacks, worker scheduling or deployment configuration | The release candidate in Test, with the real hosted configuration and redacted evidence. |
| Cross-client API contracts or shared user journeys | The integrated candidate in Test, with supported client/API compatibility checks. |
| Native storage, deep links, notifications or app distribution | Appropriate iOS/Android device evidence in addition to Test service checks. |
| Production data, payments, health records or entry hardware | Separate approved release and operational checks. Never use live payments, real notifications, identifiable records or production hardware for ordinary verification. |

A large or very large feature normally gets its own candidate. A group of smaller tickets can wait until the release is nearly complete and share one candidate. Each application repository still promotes independently under [release manifests](release-manifests.md); a shared release ticket coordinates evidence but does not force unrelated repositories to promote together.

## Release-candidate workflow

1. **Open a release-candidate ticket.** Use the [release-candidate template](templates/release-candidate-ticket.md). Name the release or feature, included tickets, repositories, candidate revisions, exclusions and evidence owners. Check that the candidate contains the intended `dev` revisions and no unreviewed work.
2. **Review and promote once.** Create one `dev` → `test` promotion PR for each repository in scope. Use the existing protected workflow, required checks and review rules. A Test promotion does not require a production manifest. Do not use the release bundle to bypass review of its constituent changes.
3. **Deploy and record.** Deploy only the reviewed candidate revisions. Complete the [Test deployment record](templates/test-deployment-record.md) with the exact commit SHAs, image digests or build IDs, migration histories, configuration revision, deployment run and isolation checks. Use fictional fixtures and keep secrets and identifiable records out of evidence.
4. **Run the release checklist.** Use the [release checklist](templates/release-checklist.md). Exercise the shared journeys, permission denials, retries, accessibility, device paths, migrations and recovery required by the release. Record observed results, environment and evidence links. Mark unavailable or unperformed checks as unverified.
5. **Fix defects on `dev`.** Raise a ticket for each defect or material improvement. Implement the fix on an issue branch from `dev`, review it and integrate it there. Do not patch `test` directly or edit the deployed candidate to hide a failure. Re-promote the updated `dev` candidate to `test` and repeat affected checks.
6. **Decide the release.** Record fixed, deferred and unresolved findings, remaining risks and the owner’s release decision. Only the accepted Test candidate is eligible for `test` → `main`. Production promotion requires the owning repository’s reviewed manifest, exact candidate pin and explicit owner approval under [release manifests](release-manifests.md).

## Candidate stability and fixes

A release candidate is identified by immutable repository revisions, not by a moving branch name. After a Test fix, update the candidate record with a new revision and a new deployment run. Keep the previous record and its failures visible. Recheck migration compatibility, client/API compatibility and rollback before each re-promotion.

Do not cherry-pick fixes directly onto `test`, force-push a shared branch or include later unrelated `dev` work in an accepted candidate. If the candidate must change, treat it as a new candidate and repeat the required review and verification. An authorised hotfix follows the separate [hotfix procedure](release-manifests.md#hotfix-release), starts from the last production release and returns to `dev` afterwards.

## Evidence vocabulary

Use the following labels in tickets, checklists and handoffs:

- **Local / CI** — a local command or hosted automated check, with its command or run link and revision.
- **Test** — an observation against the deployed candidate in the Test environment, with its deployment record.
- **Device** — an observation on a named iOS or Android build, device and accessibility configuration.
- **Recovery** — an isolated restore or rollback exercise, with source preservation, control counts and measured outcomes.
- **Unverified / Blocked** — the required observation has not been made or cannot yet be made. Never substitute a planned check or successful build for it.

The release owner decides whether the candidate is accepted, held or returned for fixes. The documentation repository publishes from `main` and has no Test deployment or release manifest.
