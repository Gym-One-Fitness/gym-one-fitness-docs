# [Release candidate] <release or feature> — bundled Test verification

Use this template for a large feature or a group of tickets approaching a release. Keep it open through Test verification and the release decision. Use fictional records and sanitised evidence only.

## Scope

- Release / feature and milestone:
- Release-candidate ticket owner and decision owner:
- AI audit ID and related handoff IDs:
- Included tickets and repositories:
- Candidate branch and full `dev` revision per repository:
- Contract and schema revisions:
- Explicit exclusions and deferred work:
- Dependencies, supported client versions and migration considerations:
- Environments and devices required:

## Candidate contents

| Repository | Included tickets | Candidate `dev` SHA | Required local / CI evidence | Exclusions or known limits |
| --- | --- | --- | --- | --- |
| API | | | | |
| Mobile | | | | |
| Web | | | | |

Confirm that each included ticket has the appropriate review and local evidence. Do not infer Test results from ticket completion. API, mobile and web promote independently; this ticket coordinates shared evidence and does not create a shared release lock.

## Acceptance checks

- [ ] AC1 — The candidate contains the listed tickets and exact reviewed revisions, with exclusions and known gaps recorded.
- [ ] AC2 — Each repository has a reviewed `dev` → `test` promotion and a deployment record identifying the deployed artefact, migration histories and isolation checks.
- [ ] AC3 — The release checklist records the actual Test, device and recovery results, including denials, retries and interrupted operations relevant to the bundle.
- [ ] AC4 — Every Test defect or material improvement has a linked ticket and an owner. Fixes were integrated on `dev`, the updated candidate was re-promoted to `test`, and affected checks were repeated.
- [ ] AC5 — The release decision identifies the accepted candidate or hold, remaining risks, rollback path and any deferred evidence. No production promotion is implied by this ticket.

## Test plan and evidence

| Check | Fixture and repeatable steps | Expected result | Observed result and evidence link | Status |
| --- | --- | --- | --- | --- |
| AC1 | | | | Unverified |
| AC2 | | | | Unverified |
| AC3 | | | | Unverified |
| AC4 | | | | Unverified |
| AC5 | | | | Unverified |

Use passed, failed, blocked or unverified. Distinguish local / CI, Test, device and recovery evidence. Record the exact candidate revision for every result.

## Test findings and re-promotions

| Finding ticket | Severity and affected journey | Fixed on `dev` revision | Re-promoted candidate and affected checks | Status / owner |
| --- | --- | --- | --- | --- |
| | | | | |

Do not patch `test` directly. A candidate change creates a new candidate and requires the applicable review and verification again.

## Handoff and release decision

- Test deployment record links:
- Final candidate SHA per repository and build / image IDs:
- Fixed, deferred and unresolved findings:
- Recovery and rollback evidence:
- Release decision, decision owner and date:
- Production promotion PR, manifest pin and explicit owner approval, if separately authorised:
