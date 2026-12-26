# Release manifests and decoupled releases

**Owner decision · 20 December 2026** · [Git workflow](git-workflow.md) · [Security operations](security-operations.md#release-safeguards) · [Delivery plan](delivery-plan.md#production-release-checks) · Tracking issue [#59](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/59)

API, mobile and web release independently on their own schedules. Product milestones, such as the roadmap versions and the shared `v0.1 Foundation` and `v1.0 Gym One Essentials` milestones, coordinate planning and cross-repository evidence. They are not shared release locks and do not require every repository to promote together. An urgent API fix does not wait for unrelated mobile or web candidates.

The docs repository publishes continuously from `main`. It does not need releases and owns no release manifests or `releases/` directory.

## Manifest ownership and storage

- Each deployable repository owns its own manifests: API for API releases, mobile for mobile app releases and web for web releases.
- Keep manifests in the owning repository on a dedicated, non-deployed branch named `release-manifests`. Do not store the authoritative manifest on `dev`, `test`, `main` or an active issue or hotfix branch.
- Use one file per production release at `releases/<release>.json`, for example `releases/v1.0.1.json`. Do not place manifests in the docs repository and do not add sibling-repository entries to a repository's manifest.
- Change manifests through a reviewed pull request into `release-manifests`. The branch is never deployed.
- Pin the full 40-character commit SHA of the manifest commit in the promotion pull request and review. For example, the API URL is `https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/<manifest-commit-sha>/releases/v1.0.1.json`. A later edit to `release-manifests` must not change the evidence for an existing promotion.
- A manifest used for a production promotion is immutable. Correct a mistake with a new release version and manifest; do not rewrite an existing manifest or shared history. Keep earlier manifests for rollback and audit evidence.

## Manifest format

Manifests record production releases only. They do not need a `destination` field because every manifest targets production (`main`); never add a test destination.

```json
{
  "release": "v1.0.1",
  "frozen": {
    "api": "<40-character candidate commit SHA>"
  },
  "base_release": "v1.0.0"
}
```

| Field | Rule |
| --- | --- |
| `release` | Unique release identifier in the owning repository. It must match the promotion pull request's `Release` field. |
| `frozen` | Full 40-character SHA of the owning repository's candidate. Use `api`, `mobile` or `web` to match the owning repository. Include only that repository's candidate and never sibling repositories. |
| `base_release` | Production release or tag from which a hotfix started. Required for a hotfix and optional for a normal release. |

Create a manifest only after the candidate has passed validation in `test`.

## Promotion to test and production

### Normal release

Use the [release-candidate ticket](templates/release-candidate-ticket.md), [Test deployment record](templates/test-deployment-record.md) and [release checklist](templates/release-checklist.md) to coordinate a large feature or a group of tickets approaching a release. Individual tickets do not each require a Test deployment. Each application repository still promotes independently.

1. Promote `dev` to `test` without a manifest. Promotion to Test does not require a `Release` or `Manifest` field; protected workflow checks and review still apply.
2. Validate the candidate in Test using the release checklist. Record exact candidate revisions and deployment evidence. Fix Test defects on `dev`, re-promote the updated candidate and repeat affected checks; do not patch `test` directly. After validation, add the production manifest to `release-manifests` through a reviewed pull request freezing the accepted candidate SHA.
3. Promote `test` to `main` with `Release` and pinned `Manifest` fields. Production requires explicit owner approval of the specific `test`-to-`main` pull request; never infer it from a feature review. The trusted gate confirms that the manifest exists at the pinned commit, the release matches, the frozen SHA matches the candidate and `test` base, and any hotfix `base_release` is recorded. Missing, mismatched, replaced or drifting evidence stops promotion.
4. Record the released commit or tag as the baseline for later hotfixes.

### Hotfix release

1. Start from the last production release commit or tag, not from `dev` when `dev` contains unreleased work.
2. Make the smallest fix with a regression test and review it at the required risk level.
3. Validate the hotfix candidate in Test without a manifest.
4. Create a new production manifest for the new release, for example `v1.0.1`, with the hotfix SHA in `frozen` and the prior production release in `base_release`.
5. Promote the candidate through the protected production gate with explicit owner approval.
6. Merge or cherry-pick the fix back into `dev` so the next regular release includes it.

The executable gate must allow the approved hotfix path without bypassing branch protection. If the gate cannot yet do so, record the technical blocker and stop; do not promote unrelated `dev` work or bypass checks.

## Compatibility boundary

Decoupled schedules do not relax shared contracts. Patch and minor API releases remain backward compatible with supported installed mobile and web versions. A breaking API change requires a new major version or a versioned API endpoint, and mobile and web adopt it on their own schedules.

Record cross-repository compatibility evidence on the relevant product milestone or issue, but do not make it a promotion gate or copy sibling SHAs into another repository's manifest. Each repository's promotion depends only on its own manifest, required checks, approval and compatibility obligations. If compatibility or rollback is uncertain, stop promotion and use the previous verified release.

## Implementation status

This policy is the approved target. As of 20 December 2026 the executable gates have not fully adopted it: the API checker still reads manifests from the docs repository, expects a `destination` field and does not yet support the hotfix path or omit manifest requirements for `test`. The docs repository has no `releases/` directory. Treat these as implementation gaps tracked in [#45](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/45), [#47](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/47) and the API implementation tickets; a separately reviewed API gate change is required. This document does not authorise a production promotion and no one may bypass protection, invent manifest evidence or weaken checks to test a promotion.
