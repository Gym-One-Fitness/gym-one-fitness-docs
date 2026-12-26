# Review authority, reviewer eligibility and owner waivers

**Owner decision · 19 December 2026** · [Engineering workflow](engineering-quality.md) · [Model contingencies](model-contingencies.md) · [Review template](templates/independent-review.md)

## Eligible reviewers

Independent review may be performed by:

- GPT-6.3 Astra;
- Kimi K3.1 Pro;
- an approved OpenCode model; or
- any other model the owner explicitly nominates for a specific pull request or issue.

The owner may nominate a reviewer model in the issue, pull request or an owner instruction recorded on either before the review starts. Record the nomination, the actual provider and the model identifier. A nomination applies to the named pull request, or to the pull request delivering the named issue, and to the revision reviewed unless the owner says otherwise. It approves sharing the relevant application code and non-sensitive context for that review. It does not approve sharing sensitive customer data; the data rules in [model contingencies](model-contingencies.md#data-and-access) still apply.

An eligible reviewer may review at every risk level, including High and Critical. This includes changes to identity, permissions, payments, encryption, health data, migrations and engineering safeguards. OpenAI review is not mandatory solely because a pull request is High or Critical risk.

Use a fresh reviewer session and report its actual provider and model. The implementation author's self-check remains distinct from independent review. Kimi K3.1 Pro is the default contingency reviewer and Gemini 4 Argon can challenge difficult decisions. The reviewer must inspect the final revision, acceptance criteria, test evidence and failure paths before recommending integration. Record uncertainties rather than claiming unavailable checks passed.

## Documentation-only changes

A documentation-only change does not require independent review. The author's self-check and passing documentation checks are sufficient. Record `Review: Not required (documentation-only)` on the pull request.

A change is documentation-only when it only edits prose, links, diagrams, templates, examples or other non-executable documentation. It is not documentation-only if it changes code, tests, executable scripts, CI workflows, schemas, contracts, configuration, permissions, security controls, release rules or other behaviour. Those changes require independent review.

The owner may still request an independent review for a documentation-only change, and an author may request one voluntarily. Record any review that is performed as usual.

## Explicit owner merge instruction

The owner may waive a PR review by explicitly asking an agent to merge an identified PR. The agent should treat that instruction as a review waiver for that PR and the revision checked at execution time. Do not ask again solely because the normal review is missing, pending or requests changes.

Before merging, identify the PR and current head, record the owner's instruction or a faithful summary and source, the target branch, UTC time, audit ID, outstanding findings and check status on the PR or linked issue. Record the outcome as **Owner review waiver**. Never fabricate an independent approval or a Ready verdict from a model.

A general statement that waivers are permitted is not a request to merge every pending PR. Do not transfer a waiver to another PR. If the head changes during execution, stop and explain the drift. A new revision needs renewed confirmation. Keep existing findings and follow-up issues visible after a waiver.

## Recorded review evidence and limitations

Automated metadata checks may verify that a review comment was posted by a trusted maintainer account, names the current revision and carries an eligible reviewer role. They cannot verify the reviewer's actual provider, model or session independence. Reviewer identity and a fresh-session basis remain typed declarations, including when the implementer and reviewer use the same GitHub account. The owner accepted this as residual risk on 17 December 2026 ([docs #44](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/44) AC2); it is a documented limitation, not a passing control. Record the actual provider and model or report the evidence as unavailable; do not present a same-account session as independently verified.

## Other controls

A review waiver does not by itself waive failed CI, unresolved conversations, incompatible release candidates, branch protection, merge conflicts or permission restrictions. If one blocks the merge, report the actual blocker and seek a specific decision only where required. Do not force-push, disable protection or mislabel evidence to complete the request.

The owner's explicit request to merge a specific test-to-main PR also supplies the required production approval for that PR. Ordinary feature merge requests do not authorise a release. Repository-local production manifests and compatibility checks remain applicable under the [release manifest policy](release-manifests.md); product milestones are planning scope, not shared release manifests. Astra remains the preferred milestone reviewer, while other eligible reviewers can contribute reviews at any risk level.

## Implementation status

This is the current owner policy and supersedes conflicting reviewer-provider requirements in earlier guidance. Executable validators may still accept only a fixed reviewer list or require OpenAI or Astra, and may not recognise an owner nomination or the documentation-only exemption. They need a separately reviewed implementation change. Until then, report the technical blocker truthfully. Do not change review labels to satisfy a validator.

On 25 December 2026 the [mobile checker](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/blob/dev/.github/scripts/check-pr.mjs) and [web checker](https://github.com/Gym-One-Fitness/gym-one-fitness-web/blob/dev/.github/scripts/check-pr.mjs) recognise the documentation-only declaration after checking changed paths. The [API checker](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/973f4f52f55e6cae2874746b2acb71b35e3a08b9/.github/scripts/check-pr.mjs) still expects a review comment link on every non-draft PR. Its draft metadata pass cannot establish that an exemption will work. The [publication record](repository-publication.md#current-protection) distinguishes this optional job from required status checks.
