# Review authority, reviewer eligibility and owner waivers

**Owner decision · updated 27 December 2026** · [Engineering workflow](engineering-quality.md) · [Model contingencies](model-contingencies.md) · [Review template](templates/independent-review.md)

## Eligible reviewers

Independent review may be performed by **any model** when the review takes place in a separate reviewer thread, chat or agent from the implementation session. There is no fixed provider or model allow-list. The reviewer may use the same provider, model family, account or harness as the implementer when it starts with a fresh conversation and does not share the implementer's live context or self-check.

Record the actual provider and model, or state that they are unavailable, together with the fact that the review ran in a separate thread, chat or agent. The owner may request a particular reviewer or model for a specific pull request or issue; that is a requirement for that work, not an eligibility limit for other reviews. A request approves sharing the relevant application code and non-sensitive context for that review; it does not approve sharing sensitive customer data. The data rules in [model contingencies](model-contingencies.md#data-and-access) still apply.

Any model may review at every risk level, including High and Critical. This includes changes to identity, permissions, payments, encryption, health data, migrations and engineering safeguards. No provider or model is mandatory solely because a pull request is High or Critical risk.

The implementation author's self-check remains distinct from independent review. Recommended reviewer choices and contingencies in [model contingencies](model-contingencies.md) are guidance, not an allow-list. The reviewer must inspect the final revision, acceptance criteria, test evidence and failure paths before recommending integration. Record uncertainties rather than claiming unavailable checks passed.

## Documentation-only changes

A documentation-only change does not require independent review. The author's self-check and passing documentation checks are sufficient. Record `Review: Not required (documentation-only)` on the pull request.

A change is documentation-only when it only edits prose, links, diagrams, templates, examples or other non-executable documentation. It is not documentation-only if it changes code, tests, executable scripts, CI workflows, schemas, contracts, configuration, permissions, security controls, release rules or other behaviour. Those changes require independent review.

The owner may still request an independent review for a documentation-only change, and an author may request one voluntarily. Record any review that is performed as usual.

## Explicit owner merge instruction

The owner may waive a PR review by explicitly asking an agent to merge an identified PR. The agent should treat that instruction as a review waiver for that PR and the revision checked at execution time. Do not ask again solely because the normal review is missing, pending or requests changes.

Before merging, identify the PR and current head, record the owner's instruction or a faithful summary and source, the target branch, UTC time, audit ID, outstanding findings and check status on the PR or linked issue. Record the outcome as **Owner review waiver**. Never fabricate an independent approval or a Ready verdict from a model.

A general statement that waivers are permitted is not a request to merge every pending PR. Do not transfer a waiver to another PR. If the head changes during execution, stop and explain the drift. A new revision needs renewed confirmation. Keep existing findings and follow-up issues visible after a waiver.

## Recorded review evidence and limitations

Automated metadata checks may verify that a review comment was posted by a trusted maintainer account, names the current revision and declares an independent reviewer. They cannot verify the reviewer's actual provider, model or separate-session basis. Reviewer identity and a fresh separate thread, chat or agent remain typed declarations, including when the implementer and reviewer use the same provider or GitHub account. The owner accepted this as residual risk on 17 December 2026 ([docs #44](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/44) AC2); it is a documented limitation, not a passing control. Record the actual provider and model or report the evidence as unavailable; do not present a same-account session as independently verified.

## Other controls

A review waiver does not by itself waive failed CI, unresolved conversations, incompatible release candidates, branch protection, merge conflicts or permission restrictions. If one blocks the merge, report the actual blocker and seek a specific decision only where required. Do not force-push, disable protection or mislabel evidence to complete the request.

The owner's explicit request to merge a specific test-to-main PR also supplies the required production approval for that PR. Ordinary feature merge requests do not authorise a release. Repository-local production manifests and compatibility checks remain applicable under the [release manifest policy](release-manifests.md); product milestones are planning scope, not shared release manifests. Preferred reviewer choices are guidance; any model may contribute an independent review at any risk level in a separate session.

## Implementation status

This is the current owner policy and supersedes conflicting reviewer-provider requirements in earlier guidance. Executable validators may still enforce an older fixed reviewer list or not recognise the documentation-only exemption; they need a separately reviewed implementation change. Until then, report the technical blocker truthfully. Do not change review labels to satisfy a validator.

The [mobile checker](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/blob/dev/.github/scripts/check-pr.mjs) and [web checker](https://github.com/Gym-One-Fitness/gym-one-fitness-web/blob/dev/.github/scripts/check-pr.mjs) recognise the documentation-only declaration after checking changed paths. The [API checker](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/.github/scripts/check-pr.mjs) accepts any `Reviewer: Independent <model>` label in a separate-session review for feature and Test promotion PRs, accepts manifest-free `dev` → `test` promotions, and keeps the production owner approval and pinned-manifest checks; it still expects a review comment link for every non-draft PR and does not implement the documentation-only exemption. Its draft metadata pass cannot establish that an exemption will work. The [publication record](repository-publication.md#current-protection) distinguishes this optional job from required status checks.
