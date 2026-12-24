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

Create an issue branch from `main` for each change and open a pull request into `main`. Review the exact head through the pull request. Keep the issue open while required checks or independent review are outstanding. Documentation-only changes do not require independent review. A ready verdict does not authorise a release or deployment.

### Ticket clarification and board statuses

Each milestone project board tracks ticket readiness through the `Status` field. Move a `Backlog` ticket to `In Analysis` when a requirement agent begins clarifying its scope, requirements, contracts, dependencies or acceptance checks. A ticket in `In Analysis` is under clarification and is not ready for implementation: do not claim it, branch from it or implement its intended behaviour.

While the ticket is in `In Analysis`, the requirement agent reads the full issue and approved references, asks the owner or gym about missing business rules instead of inventing them, and records the answers on the issue. Update the issue body using the [ticket template](templates/engineering-ticket.md), preserving existing criterion labels and appending new checks without renumbering. Move the card to `Ready` only when the outcome and exclusions are explicit, every acceptance check names a test or repeatable manual check, and each remaining decision is resolved or recorded with an owner and next step. If clarification is incomplete or blocked, leave the card in `In Analysis` and record the outstanding question and decision owner on the issue.

The later statuses track implementation, review, integration and testing evidence after the ticket reaches `Ready`.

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
| Publish changes | Preserve verified pushes to the intended issue branch created from `origin/main`. Keep production credentials outside the engineering session. | Inspect the proposed remote and ref. Test rejection of unauthorised destinations using a local dummy remote. |

Review [OpenCode permissions](https://opencode.ai/docs/permissions/) and [instruction discovery](https://opencode.ai/docs/instructions/) for the installed version. Check that the workspace and repository instructions apply in the directory where work starts. Restrict credentials and filesystem access independently of command matching. Never resolve a blocked action by granting blanket access.

## GitHub Actions and architecture tests

The baseline below describes repository files observed on 15 December 2026. Hosted results apply only to the linked revisions. Branch protection is separate.

| Repository | Existing baseline | Agreed follow-up |
| --- | --- | --- |
| Docs | [Documentation workflow](../.github/workflows/docs.yml) runs the locked install and tests. | Keep contract examples, links, requirement IDs, roadmap coverage and contrast checks passing. |
| API | [API quality](https://github.com/Gym-One-Fitness/gym-one-fitness-api/actions/runs/49412575349) and [Compose smoke](https://github.com/Gym-One-Fitness/gym-one-fitness-api/actions/runs/49412575226) passed. Includes format, build and architecture tests. | Add database integration, migration recovery and installed client compatibility checks. |
| Mobile | [Mobile quality](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/actions/runs/49412590039) passed with a locked install, type checks, lint, shared UI import checks and both Jest presets. | Add generated client checks after contract integration. Track physical device and accessibility evidence separately. |
| Web | Planning scaffold. | Add lint, type, build, component and browser checks with the scaffold. Test server-only dependency boundaries, keyboard journeys and restricted routes. |

For each workflow, cover pushes to issue branches and pull requests into `main`. Limit token permissions and use isolated test dependencies. Record the run link and commit. Verify failures with a disposable change before marking a check enforced. A check triggered after a push provides feedback on that commit. Verify promotion restrictions separately.

For [module boundaries](../architecture-decisions/0011-module-design.md), include a permitted dependency and a forbidden example that proves the rule can fail. Exercise the actual module graph. On mobile, keep feature logic out of route files and prevent shared controls depending on individual features. On web, ensure browser code cannot import server credentials or privileged adapters.

## Rollout checks

See the [Foundation ticket review and suggested trial](foundation-readiness.md). Each repository has an engineering issue template on `main`. Verify the issue chooser after the template reaches the default branch. Keep the copies aligned with the [source template](templates/engineering-ticket.md).

- [ ] Verify the effective OpenCode permissions with dummy files and remotes.
- [ ] Publish the ticket template to each participating repository and check a sample issue retains all acceptance criteria.
- [ ] Confirm each relevant CI check runs against the delivered revision and detects an intentional failure in isolation.
- [x] Record architecture test coverage and gaps for each codebase.
- [ ] Trial the independent review template on a real change and trace a correction through re-verification.
