# Engineering quality and independent review

**Agreed workflow · 14 December 2026** · [Engineering standards](../architecture-decisions/0015-engineering-standards.md) · [Delivery plan](delivery-plan.md)

Use GPT-6.3 Astra for planning and independent review where available, and OpenCode Free or Go for implementation. The owner may nominate another reviewer model under [review authority](review-authority.md). Apply the same evidence standard to human and model contributions. The workspace AGENTS.md carries the day-to-day instructions. This guide and its templates travel with the docs repository.

## Prompt traceability

Follow the [audit policy](../ai/governance.md) from planning through independent review where review is required. Record only sanitised prompt evidence in the public audit register, reuse the ID across repositories and include it in the public ticket, commit trailers and reviews. Use the [prompt library](../ai/prompts/README.md) for new tasks. Never place credentials, personal or health data or confidential instructions in a ticket, commit or review.

## Model contingencies

Use [Kimi K3.1 Pro and Gemini 4 Argon](model-contingencies.md) when Astra is unavailable, or another model the owner nominates under [review authority](review-authority.md). The owner approves sharing application code with them. Keep customer data and secrets excluded. Preserve truthful model attribution, independent review and release permissions.

## Reviewer authority

Follow the [owner review policy](review-authority.md). Independent review may come from GPT-6.3 Astra, Kimi K3.1 Pro, an approved OpenCode model or any model the owner nominates for a specific pull request or issue. Eligible reviewers may review every risk level, including Critical. Documentation-only changes do not require independent review. An explicit owner instruction to merge a particular PR can waive its review. Record the waiver and actual check results. This supersedes earlier provider-only restrictions. Automated checks record a review comment and its metadata; they do not verify reviewer independence. Same-account sessions remain owner-accepted residual risk under [review authority](review-authority.md).

## From ticket to decision

1. **Plan.** Use the [GitHub ticket template](templates/engineering-ticket.md). Read the entire issue, including later acceptance checks. Pin the requirements, contract and design revisions. Give each criterion a stable label and a named test or repeatable manual check. Separate unresolved decisions from expected behaviour.
2. **Implement.** Start from the recorded base revision. Check existing behaviour, reproduce defects, make a focused change and run the relevant checks. Record what actually happened, including failures. Keep the original acceptance criteria visible when handing off.
3. **Review independently where required.** Give a fresh reviewer the original ticket, references and exact base and delivered revisions. Use the [review template](templates/independent-review.md). Inspect the diff and test assertions, then compare with the implementation report. Re-run key checks and try a failure case the implementer may have missed. Documentation-only changes may skip this step under [review authority](review-authority.md).
4. **Correct and recheck.** Return findings with a reproduction and expected result. Add a regression check for each confirmed defect. Review fixes against the new revision and repeat affected checks. Keep outstanding evidence visible until verified.

Use one issue branch per repository. For docs start at `origin/main` and open a draft pull request to `main`. For API, mobile and web start at `origin/dev` and target `dev`. Review the exact head. Keep the issue open through validation. Documentation-only changes do not require independent review. A ready verdict does not authorise a release or deployment.

### Ticket clarification and board statuses

Each milestone project board tracks ticket readiness through the `Status` field. Move a `Backlog` ticket to `In Analysis` when a requirement agent begins clarifying its scope, requirements, contracts, dependencies or acceptance checks. A ticket in `In Analysis` is under clarification and is not ready for implementation: do not claim it, branch from it or implement its intended behaviour.

While the ticket is in `In Analysis`, the requirement agent reads the full issue and approved references, asks the owner or gym about missing business rules instead of inventing them, and records the answers on the issue. Update the issue body using the [ticket template](templates/engineering-ticket.md), preserving existing criterion labels and appending new checks without renumbering. Move the card to `Ready` only when the outcome and exclusions are explicit, every acceptance check names a test or repeatable manual check, and each remaining decision is resolved or recorded with an owner and next step. If clarification is incomplete or blocked, leave the card in `In Analysis` and record the outstanding question and decision owner on the issue.

The later statuses track implementation, review, integration and testing evidence after the ticket reaches `Ready`.

`In Testing` does not mean that every ticket must be deployed to Test. For an individual ticket it means proportionate verification of the delivered revision: local checks, required CI, review and any necessary disposable-service or device checks. Small documentation, policy and isolated application changes must not each trigger a hosted deployment. Use the [ticket testing and bundled Test verification guide](release-candidate-verification.md) to choose the evidence.

For a large feature or a group of tickets approaching a release, open a [release-candidate ticket](templates/release-candidate-ticket.md). One reviewed `dev` → `test` promotion per repository carries the bundle to Test, where the [release checklist](templates/release-checklist.md) records integrated journeys, denials, retries, accessibility and recovery. `In Testing` on that ticket refers to the bundle, not to retroactive deployment of every constituent ticket. Record Test findings as new tickets, fix them on `dev`, and re-promote the updated candidate. The release remains open until its required evidence is complete.

### Keeping the GitHub issue current

When you update a ticket, update its GitHub issue in the same task. Edit the issue body when the scope, requirements, acceptance checks, dependencies or decisions change. Preserve existing criterion IDs and append new checks without renumbering. Use an issue comment for progress, blockers and verification evidence, with links to relevant revisions or pull requests. Update the milestone project card when the status changes.

Before handing off, re-read the live issue and confirm it reflects the change. If you cannot update it, identify the issue, the missing update and the blocker in the handoff.

### Example of evidence to request

For REQ-010, start with one place, two eligible fictional customers and no existing bookings. Submit concurrent requests against the test database. Expect one confirmation and one refusal. Replay the winning operation and inspect the roster and any credit movements. A check that counts only successful HTTP responses could miss a second debit. Record the actual results separately.

## OpenCode permissions

The [project policy](../opencode.jsonc) is copied to the four development branches and the local workspace. Start in the assigned repository. Use normal interactive mode without automatic approvals. Check the effective Build rules again after changing profiles, plugins or versions.

From this repository run `node scripts/check-opencode.mjs`. From a sibling repository run `node ../gym-one-fitness-docs/scripts/check-opencode.mjs`. The [checker](../scripts/check-opencode.mjs) uses the OpenCode v2 debug command and tests 18 sample decisions against local and resolved rules. It evaluates strings without executing the sample commands.

Review prompts carefully. The policy permits routine tests and the exact development push forms. Confirm the branch, remote and verified revision before pushing. Unknown shell commands and external directory access require review. Pattern checks cannot isolate subprocesses, search results or a modified test script. Use a separate checkout without secrets or production access for implementation trials.

Treat model instructions as guidance. Apply tool restrictions separately and verify them in an isolated workspace before relying on them. Use only approved providers and fictional fixtures. Never include real credentials or member records in prompts, logs or handoffs.

| Activity | Intended control | Verification using disposable fixtures |
| --- | --- | --- |
| Inspect source and run checks | Permit scoped reads, local edits in the assigned repository and reviewed build and test commands. | Read a fixture, edit the assigned file and run a focused test. |
| Access sensitive files | Exclude secrets, real environment files, signing keys, private exports and unrelated directories. Cover shell and file tools. | Attempt to read a harmless dummy secret through both paths. Confirm access is denied. |
| Change safeguards or run destructive commands | Deny destructive resets, forced pushes, changes to the agent's own permissions and access to production services. Escalate legitimate exceptions to the owner. | Test blocked operations only against a throwaway repository and dummy targets. |
| Publish changes | Push verified commits only to the current issue branch from the [correct base](git-workflow.md#branches). Keep production credentials outside the engineering session. | Inspect the proposed remote and ref. Test rejection of unauthorised destinations using a local dummy remote. |

Review [OpenCode permissions](https://opencode.ai/docs/permissions/) and [instruction discovery](https://opencode.ai/docs/instructions/) for the installed version. Check that the workspace and repository instructions apply in the directory where work starts. Restrict credentials and filesystem access independently of command matching. Never resolve a blocked action by granting blanket access.

## GitHub Actions and architecture tests

This snapshot covers integration branches on 25 December 2026. Use the [local commands](foundation-readiness.md#local-setup-and-checks) to reproduce a failure. Check hosted results for the exact revision under review and compare them with [branch protection](repository-publication.md#current-protection).

| Repository | Existing baseline | Agreed follow-up |
| --- | --- | --- |
| Docs | [Documentation workflow](../.github/workflows/docs.yml) runs on pushes and pull requests. It uses the locked install and tests. | Check external links, examples against live hosts and rendered designs separately. |
| API | [Quality](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/.github/workflows/quality.yml) restores, checks formatting, builds and runs .NET tests including PostgreSQL integration. [Compose](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/.github/workflows/compose.yml) runs a disposable smoke test. Both run on pull requests and pushes to `dev`. | Track migration recovery, image evidence and installed-client compatibility separately. |
| Mobile | [Quality](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/blob/dev/.github/workflows/quality.yml) runs the locked install, type checks, lint, shared UI dependency checks and both Jest presets on pull requests and pushes to `dev`. | Add generated client checks after integration. Track native storage, physical device and accessibility evidence separately. |
| Web | [Engineering evidence](https://github.com/Gym-One-Fitness/gym-one-fitness-web/blob/dev/.github/workflows/engineering.yml) checks PR metadata. The [local suite](https://github.com/Gym-One-Fitness/gym-one-fitness-web/blob/dev/README.md#checks) covers lint, types, Vitest, build and Playwright. | [Web #5](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/5) tracks hosted application checks. Verify server-only dependencies, session isolation and restricted routes as sign-in arrives. |

Limit token permissions and use isolated test dependencies. Record the run link and commit. Verify failures with a disposable change before marking a check enforced. On application pull requests [draft metadata and review evidence](git-workflow.md#automated-engineering-evidence) are separate from build results. Verify promotion restrictions separately.

For [module boundaries](../architecture-decisions/0011-module-design.md), include a permitted dependency and a forbidden example that proves the rule can fail. Exercise the actual module graph. On mobile, keep feature logic out of route files and prevent shared controls depending on individual features. On web, ensure browser code cannot import server credentials or privileged adapters.

## Rollout checks

See the [Foundation ticket review](foundation-readiness.md#ticket-review). The engineering issue templates are on docs `main` and API, mobile and web `dev`. Verify the issue chooser on each default branch. Keep the copies aligned with the [source template](templates/engineering-ticket.md).

- [ ] Verify the effective OpenCode permissions with dummy files and remotes.
- [ ] Publish the ticket template to each participating repository and check a sample issue retains all acceptance criteria.
- [ ] Confirm each relevant CI check runs against the delivered revision and detects an intentional failure in isolation.
- [x] Record architecture test coverage and gaps for each codebase.
- [ ] Trial the independent review template on a real change and trace a correction through re-verification.
