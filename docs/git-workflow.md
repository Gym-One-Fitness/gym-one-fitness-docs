# Issue branches and release review

[Decision](../architecture-decisions/0018-delivery-workflow.md) · [Engineering checks](engineering-quality.md) · [Audit](../ai/governance.md) · [Release manifest](templates/release-manifest.md) · [Release review](templates/release-review.md)

## Start and track work

Each implementation belongs to one open milestone issue in its repository. A cross-repository story has linked child tickets. One agent owns each ticket at a time. Check the latest issue activity before claiming work. Record the private audit ID in the issue body. Use [the ticket template](templates/engineering-ticket.md).

| Project status | Evidence and action |
| --- | --- |
| Backlog | Refine outcome, acceptance criteria and dependencies. |
| Ready | Scope, decisions, designs, fixtures and checks are clear. Confirm dependencies are met. |
| In Progress | Claim the issue. Post agent, model when known, audit ID, starting SHA, branch and plan. Maintain a checklist and post material milestones. |
| Blocked | Explain the cause, attempted checks, decision needed and owner. Resume with an update. |
| In Review | Link the PR, exact head, criteria, tests and missing evidence. Identify the required independent reviewer. |
| Changes Requested | Link findings, fixes, rechecked revisions and results. Return to review. |
| Integrated | Post the squash SHA, PR and remaining release checks. Keep the issue open. |
| In Testing | Link the reviewed manifest and staged build. Record validation and regressions. |
| Done | Attach the required release result and version. Close only after validation. |

Use an issue comment at each transition and meaningful milestone. Never post credentials, raw prompts or private member data. If an update fails, keep the work and retry the missing event. From docs, preview the destination with the [CLI helper](../scripts/issue-update.mjs) and add `--publish` to post a reviewed message and move the card. Use the project number from the board URL. The helper needs an existing issue on that board and GitHub CLI access to issues and projects. It skips identical recent comments on retry.

```sh
node scripts/issue-update.mjs mobile 54 2 "In Review" /path/to/update.md
```

## Branch and push

Fetch the intended origin. Start from its current dev commit. Use `feature/123-description`, `fix/`, `refactor/`, `docs/`, `testing/`, `chore/` or explicitly authorised `hotfix/` with the local issue number and lowercase hyphenated words. Use separate worktrees for concurrent changes. Keep hotfixes traceable and reconcile them through the same promotion chain.

```sh
git fetch origin
git switch --no-track -c feature/123-description origin/dev
git push -u origin HEAD
```

Commit verified changes using conventional messages and [audit trailers](../ai/governance.md). Inspect the remote and diff first. Push only the checked-out issue branch. Never force pushes or skip hooks. Merge or refresh dev carefully and recheck the resulting head. Open a draft PR to dev after meaningful progress. Use the branch's [PR template](../.github/pull_request_template.md) explicitly until available by default. Use issue references without auto-closing keywords.

The reviewed [pre-push hook](../.githooks/pre-push) blocks direct shared branch changes, missing audit IDs, mismatched branches and forced updates. In fresh clones inspect active hooks and copy the script to the path returned by `git rev-parse --git-path hooks/pre-push` with executable permissions. Preserve existing hooks and refresh installed copies after review. Do not install unreviewed hooks from incoming branches.

## Feature review and integration

The author runs self-review first. Use a fresh OpenCode session for low and medium risk. Require independent OpenAI review for high and critical risk, including concurrency, offline sync, provider changes, identity, authorisation, payments, encryption, health, migrations, audit controls, CI and agent policy. Review the original issue before the author summary. Never use the implementer's self-review as independent approval.

Use the [independent review](templates/independent-review.md). Post the review on the PR, then link its comment in the Review field. A GitHub account used by two sessions does not establish reviewer independence. Verify identity, evidence, issue coverage, actual risk and absence of blockers separately. A machine-readable review comment starts with the following fields and includes the supporting report below them.

```text
Reviewer: Independent OpenCode
Revision: <full head SHA>
Verdict: Ready
```

Use `Independent OpenAI` for stronger review. If changes are needed, keep the PR in draft and record the findings. Recheck the latest revision after every push. Before integration, move to ready for review and require a fresh successful evidence run on the final head. Draft checks cover metadata only. Re-run affected checks after material base changes. Verify all CI, issue criteria, documentation, security checks and the private audit record. Squash into dev with the issue number and audit trailers in the final message. Verify the resulting commit, then delete only the merged issue branch through GitHub.

## Milestone review and promotion

1. For every milestone including internal releases, prepare a release tracking issue per participating repo and a [manifest](templates/release-manifest.md) pinned in docs. Record the exact dev heads separately from the manifest commit. Keep the manifest outside the candidate history on its own reviewed docs branch to avoid self-reference. Freeze those heads for review. Any change requires a new manifest and renewed review.
2. Open draft dev → test PRs referencing the same immutable manifest. Use a separate GPT-6.3 Astra session for [release review](templates/release-review.md). If unavailable, report the block. Never silently substitute or self-approve. Assess cumulative changes across repositories and distinguish executed tests from supplied CI evidence.
3. Search for existing findings before creating corrective issues. Link the original issue, PR, release and affected criteria. P0 critical and P1 high block promotion. P2 normally blocks unless the owner documents a deferral, mitigation and follow-up. Track P3 and suggestions separately. Fix through issue branches and repeat review.
4. After a Ready verdict, publish a review comment with reviewer `GPT-6.3 Astra` and the exact head on each PR. The authorised release reviewer may merge dev into test using merge commits only after confirming all heads, evidence and required approvals. Use a head SHA condition. Halt on drift or partial promotion. Reconcile all repos before deployment. Never promote unrelated commits.
5. Validate staging, migrations, recovery, accessibility and customer journeys. Internal milestones can end here. For production, require a test → main PR with the manifest and explicit owner approval of the exact test revision, recorded as `Reviewer: Owner`. Verify the owner directly. Use a merge commit, version tag, release notes and rollback plan. Never delete dev or test.

## Enforcement limits

On 15 December 2026 GitHub returned HTTP 403 for private branch protection on the current plan. Keep repositories private. CI and hooks provide feedback and local restrictions. They cannot enforce remote merge authority, model identity, issue closure or protection against bypass. Reviewers must inspect governance changes and final workflow files independently. The PR check reads issue and review metadata with a read-only token. It cannot verify cross-repository audit contents, every criterion, successful production testing or actual approval authority.

When supported, protect dev, test and main against deletion, force and direct pushes. Require up-to-date checks, dismissal of stale approvals, resolved conversations and restricted promotion authority. Verify with an isolated negative test before claiming enforcement. Keep shared branch auto-deletion disabled.
