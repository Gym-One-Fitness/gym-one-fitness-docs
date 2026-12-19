<!-- Keep the field labels. Replace examples with actual evidence and use Refs instead of automatic issue closure. Use sanitised evidence and fictional examples only. -->
Issue: #NUMBER
Audit: AI-YYYY-NNNN
Risk: low | medium | high | critical
Review: pending | Not required (documentation-only) | Owner review waiver

## Scope
Describe the outcome, exclusions, requirement IDs and affected documents or contracts. Name the base branch.

## Acceptance evidence
AC1 — Expected result, check or manual review, observed result and status (passed, failed, blocked or unverified). Include every issue criterion.

## Verification
Commands and results, for example `npm test`, plus link, requirement ID and contract checks for the changed documents. Record any check not run and why.

## Risk and rollback
Describe the effect on people, workflow, policy and tooling. Explain how to revert.

## Independent review
For a documentation-only change, replace pending with `Not required (documentation-only)` and record the passing documentation checks. For any other change, keep this PR in draft until the documentation evidence is ready. Replace pending with a link to the independent review comment on this PR. Identify the reviewer's actual provider and model, exact head SHA, checks and verdict.
