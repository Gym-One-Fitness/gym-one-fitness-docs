# Review authority and owner waivers

**Owner decision · 17 December 2026** · [Engineering workflow](engineering-quality.md) · [Model contingencies](model-contingencies.md) · [Review template](templates/independent-review.md)

## Eligible reviewers

Approved OpenCode models may perform independent reviews at every PR risk level, including High and Critical. This includes changes to identity, permissions, payments, encryption, health data, migrations and engineering safeguards. OpenAI review is no longer mandatory solely because a PR is High or Critical risk.

Use a fresh reviewer session and report its actual provider and model. The implementation author's self-check remains distinct from independent review. Kimi K3.1 Pro is the default contingency reviewer and Gemini 4 Argon can challenge difficult decisions. The reviewer must inspect the final revision, acceptance criteria, test evidence and failure paths before recommending integration. Record uncertainties rather than claiming unavailable checks passed.

## Explicit owner merge instruction

The owner may waive a PR review by explicitly asking an agent to merge an identified PR. The agent should treat that instruction as a review waiver for that PR and the revision checked at execution time. Do not ask again solely because the normal review is missing, pending or requests changes.

Before merging, identify the PR and current head, record the owner's instruction or a faithful summary and source, the target branch, UTC time, audit ID, outstanding findings and check status on the PR or linked issue. Record the outcome as **Owner review waiver**. Never fabricate an independent approval or a Ready verdict from a model.

A general statement that waivers are permitted is not a request to merge every pending PR. Do not transfer a waiver to another PR. If the head changes during execution, stop and explain the drift. A new revision needs renewed confirmation. Keep existing findings and follow-up issues visible after a waiver.

## Other controls

A review waiver does not by itself waive failed CI, unresolved conversations, incompatible release candidates, branch protection, merge conflicts or permission restrictions. If one blocks the merge, report the actual blocker and seek a specific decision only where required. Do not force-push, disable protection or mislabel evidence to complete the request.

The owner's explicit request to merge a specific test-to-main PR also supplies the required production approval for that PR. Ordinary feature merge requests do not authorise a release. Milestone manifests and cross-repository consistency checks remain applicable. Astra remains the preferred milestone reviewer, while approved OpenCode reviewers can contribute reviews at any risk level.

## Implementation status

This is the current owner policy and supersedes conflicting reviewer-provider requirements in earlier guidance. Existing executable validators may still require OpenAI or Astra or lack a waiver path. They need a separately reviewed implementation change to accept genuine OpenCode review evidence and a verifiable owner waiver. Until then report the technical blocker truthfully. Do not change review labels to satisfy a validator.
