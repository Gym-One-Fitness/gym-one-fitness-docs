# Git workflow

**Adopted 17 December 2026** · [Engineering quality](engineering-quality.md) · [Review authority](review-authority.md) · [Model contingencies](model-contingencies.md) · [Repository publication](repository-publication.md)

The docs repository has one long-lived branch, `main`. Changes are made on issue branches created from `main` and merged back into `main` through a pull request.

## Branches

| Repository | Ordinary issue branch starts at | Draft PR target |
| --- | --- | --- |
| Docs and public organisation profile | `origin/main` | `main` |
| API, mobile and web | `origin/dev` | `dev` |

Check the current [milestone status](engineering-quality.md#ticket-clarification-and-board-statuses), fetch the base and record its SHA before starting. Use linked local issues for a change spanning repositories, with the same [audit ID](../ai/governance.md) for the coherent task. Keep each PR scoped to its repository. Follow the separate [hotfix and release process](release-manifests.md) for production changes.

For docs:

- Create one branch per issue from the current `main`: `type/issue-description`, for example `docs/52-single-main-workflow`.
- Allowed types are feature, fix, refactor, docs, testing, chore and authorised hotfix. The issue number is required.
- Do not push directly to `main`. Protection on `main` requires a pull request and the `verify` check, and blocks force pushes and deletion.
- Use a separate worktree for concurrent work.

## Commits

- Every new commit carries an `AI-Audit: AI-YYYY-NNNN` trailer that matches the issue's audit ID.
- AI-assisted commits also carry an `AI-Agent` trailer.
- Keep the trailers in the final block of the commit message.
- Commits delivered by an issue branch must carry the trailers, including merge commits created on that branch. Commits already reachable from the base branch before it was merged into the issue branch are base history and are not revalidated under the new task ID. For API, mobile and web issue branches, the local guard checks commits in `merge-base(origin/dev, HEAD)..HEAD`, and an implementation pull request into `dev` validates every pull request commit. Promotion pull requests carry history already checked at integration.

## Pull requests

The steps below describe docs. In the application repositories use the local PR template and the [checks for that repository](engineering-quality.md#github-actions-and-architecture-tests) against `dev`.

1. Open a draft pull request into `main` from the issue branch, using the repository template. Fill in the issue, audit ID, risk and review fields.
2. Wait for the `verify` check on the exact head. Fix failures on the same branch.
3. Obtain independent review where required, as set out in [review authority](review-authority.md). Documentation-only changes do not require it. Keep the pull request in draft until the review or the documentation-only exemption is recorded.
4. Mark the pull request ready and merge it. Use a squash merge for a single feature. Use a merge commit when the change brings several commits together and their history should remain visible.
5. Delete the merged issue branch through GitHub.
6. Record the integration commit on the issue and keep the issue open until validation is complete.

## Documentation-only changes

A pull request that only edits documentation does not require independent review. Record `Review: Not required (documentation-only)` in the pull request and rely on the author's self-check and the `verify` check.

A change is documentation-only when it only edits prose, links, diagrams, templates, examples or other non-executable documentation. If it changes code, tests, executable scripts, CI workflows, schemas, contracts, configuration, permissions, security controls, release rules or other behaviour, it is not documentation-only and needs independent review.

## Automated engineering evidence

API, mobile and web run an optional `Engineering evidence` workflow on pull requests. Drafts report `Draft metadata (not review evidence)`. Non-draft runs check review evidence against the current pull request and revision. The [implementation notes](review-authority.md#implementation-status) explain which repositories recognise documentation-only changes.

The workflow rejects stale events and withdrawn or superseded evidence, but editing or deleting a review comment does not rerun it. It runs pull-request code with read-only scopes, no persisted credentials and no secrets. A change to the checker cannot authorise its own integration. Before merging, verify branch protection and any required review directly, including the current comment and reviewer independence.

## Owner waivers

The owner may waive an independent review by explicitly asking for a named pull request to be merged. The waiver applies to the head that was checked at merge time. Record the instruction, head, target, time, audit ID and outstanding findings on the issue. A waiver does not waive failed checks or protection. See [review authority](review-authority.md).

## Releases and manifests

API, mobile and web release independently on their own schedules. Product milestones coordinate scope and cross-repository evidence but are not shared release locks. The docs repository publishes continuously from `main` and owns no release manifests.

Use [ticket testing and bundled Test verification](release-candidate-verification.md) for the release-candidate ticket, one reviewed `dev` → `test` promotion per repository and the Test deployment record. Individual tickets do not each require a Test deployment. Test defects are fixed on `dev`, then the updated candidate is promoted again; do not patch `test` directly.

Each deployable repository owns production-only `releases/<release>.json` manifests on its own non-deployed `release-manifests` branch. Promotion to `test` does not require a manifest. Promotion to production requires a reviewed, pinned manifest and explicit owner approval. Follow [release manifests](release-manifests.md) for storage, schema, hotfix and compatibility rules.

Before any Test or Production promotion, check [security operations](security-operations.md), the [Test runbook](staging.md) and the [known differences between policy and executable checks](release-manifests.md#implementation-status).
