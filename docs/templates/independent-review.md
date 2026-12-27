# Independent engineering review

Use this template when independent review is required. Documentation-only changes do not require it; record `Review: Not required (documentation-only)` on the pull request under [review authority](../review-authority.md).

- AI audit ID, review handoff and any corrective revision IDs, used as public cross-references. Include only sanitised evidence and observations; keep confidential prompts, credentials, personal or health data and hidden instructions out of public reviews.
- Original ticket, milestone and applicable requirements
- Reviewer, actual provider and model (or unavailable), confirmation of a separate review thread/chat/agent from implementation, owner-requested reviewer where applicable, and review date
- Contingency or availability note and handoff when applicable, following [the model procedure](../model-contingencies.md)
- Repository, base commit and delivered commit
- Approved contract and design references

## Evidence

Read the full ticket and inspect the diff before relying on the implementation summary. Include every acceptance check, including later additions.

| Criterion | Code and test location | Independent check and observed result | Status |
| --- | --- | --- | --- |
| AC1 | | | Unverified |

Use passed, failed, blocked or unverified. Record the commands or manual steps repeated, CI run links and any remaining device or integration checks.

- [ ] Compare scope, dependencies and generated files with the plan.
- [ ] Confirm assertions detect incorrect outcomes and no checks were weakened or silently skipped.
- [ ] Exercise a relevant failure or boundary case and inspect side effects.
- [ ] Assess applicable permissions, data exposure, retries, recovery, accessibility and installed-client compatibility.

## Findings and corrections

| Severity | Criterion and file location | Reproduction, expected result and impact | Fix revision and retest |
| --- | --- | --- | --- |
| | | | |

Separate blocking defects from optional improvements. Record gaps explicitly when no defect is reproduced.

## Decision

Choose one verdict and explain the evidence.

- **Ready** — Required checks passed and blocking findings are resolved.
- **Changes needed** — Identify the failing behaviour and required correction.
- **Verification outstanding** — Identify missing evidence and who can obtain it.

Record residual risk, next action and the latest revision reviewed. Revisit the decision after further changes.


## Owner waiver when applicable

Use the [review authority policy](../review-authority.md). Record the owner instruction and source, PR, target, head SHA, UTC time, audit ID, outstanding findings and actual check results. Mark the outcome Owner review waiver. Do not claim that independent review passed.
