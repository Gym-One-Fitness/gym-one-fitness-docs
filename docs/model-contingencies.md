# Model availability and contingency work

**Adopted 16 December 2026** · [Engineering workflow](engineering-quality.md) · [Audit policy](../ai/governance.md) · [Handoff prompt](../ai/prompts/contingency.md) · [Tracking issue](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/50)

Keep planning and engineering review moving when GPT-6.3 Astra is unavailable because of limits, outages or account access. The project owner approves sharing application code with Kimi K3.1 Pro and Gemini 4 Argon. The owner may also nominate a reviewer model for a specific pull request or issue under [review authority](review-authority.md); that nomination approves sharing the relevant application code and non-sensitive context for the review. None of these models receives sensitive customer data.

## Model roles

| Role | Normal choice | Contingency |
| --- | --- | --- |
| Architecture, planning and trade-offs | GPT-6.3 Astra | Kimi K3.1 Pro in a fresh planning session |
| Independent feature review | Astra, Kimi K3.1 Pro, an approved OpenCode model or a model the owner nominates | Kimi K3.1 Pro in a fresh reviewer session |
| Challenge a difficult design or consequential finding | Independent stronger review | Gemini 4 Argon reviews the same evidence separately |
| Milestone review | GPT-6.3 Astra | Kimi may prepare the full review and Gemini may challenge it, or the owner may nominate another eligible reviewer. Promotion remains subject to the [repository release rules](release-manifests.md). |
| Implementation | Assigned OpenCode model | Keep the assigned engineer separate from the reviewer |

These are approved alternatives for continuity. They have not been validated as equivalent to Astra on this project. Choose the exact named model from the current OpenCode Go catalogue. Record the actual provider and model identifier. Check available reasoning settings and use an appropriate thorough setting for complex review. Do not invent unsupported parameters, substitute a similarly named model or assume a successful response means all tools worked.

The [OpenCode Go catalogue](https://opencode.ai/console/go) listed both choices when checked on 16 December 2026. Availability and limits can change. Go models share subscription limits. Switching models might not resolve exhausted Go usage. Do not enable paid overage or change subscriptions without the owner's approval.

## Switching procedure

1. Confirm the failure from the actual limit message or service response. Stop repeated requests while a reset or outage is known. Record the reason and reset time only if supplied.
2. Post an issue update with the active branch, base and head SHAs, private-data exclusions, audit ID, completed criteria and remaining checks. Mark work Blocked only if no useful independent work remains.
3. Prepare the [contingency handoff](../ai/prompts/contingency.md). Include approved requirements, ADRs, contracts, designs, original acceptance criteria, prior findings and actual test evidence. Link the original task. Use the same audit ID for continued work.
4. Start a separate reviewer session in the same project. Verify its model and tool access. Give it the original criteria and diff first. The author summary is supplementary. If the original implementer used Kimi, use an independent Gemini session for the review where available.
5. Review the exact revision and run the applicable checks. Report each criterion as passed, failed, blocked or unverified. Create deduplicated corrective issues and return fixes to the engineer. Keep progress and evidence on the original issue and PR.
6. On completion, post the actual model, reason for substitution, inspected revisions, executed checks, findings, verdict and remaining risk. Never label a Kimi or Gemini verdict as an OpenAI or Astra verdict.

Use the normal issue branch, PR and audit workflow. A contingency does not grant extra permissions or permission to edit the controls governing that review.

## Decisions and independent challenge

For architectural choices, compare alternatives against the same constraints, including delivery effort, operating cost, data isolation, compatibility, reversibility and future client needs. Identify the evidence and assumptions behind each judgement, the migration path and the conditions that would justify revisiting it. Proposals remain proposals until accepted by the owner.

Ask Gemini for a separate assessment when a choice is difficult to reverse, affects identity, payments, encryption, health records, database migrations or release controls, or when Kimi identifies substantial uncertainty. Provide the original criteria before Kimi's conclusions. Record disagreements with evidence. If a material disagreement remains, continue reversible work and leave the disputed integration or decision pending owner resolution or Astra review.

## Review authority and release gates

GPT-6.3 Astra, Kimi K3.1 Pro, approved OpenCode models and models the owner nominates for a specific pull request or issue may independently review at every risk level, including High and Critical. Documentation-only changes do not require independent review. An explicit owner request to merge an identified PR can waive review. Follow the [owner review policy](review-authority.md) for truthful attribution, final revisions and waiver evidence.

Astra remains the preferred milestone reviewer for cross-repository readiness. Repository-local production manifests, compatibility obligations, permissions and protection still apply under the [release manifest policy](release-manifests.md); product milestones are not shared release manifests. Some pending validators accept only a fixed reviewer list and do not yet support owner nominations, the documentation-only exemption or an owner waiver. Record those implementation gaps without falsifying review identity or bypassing protection.

## Return to the primary reviewer

When Astra becomes available, hand back the exact revisions, fallback reports, test evidence, decisions, disagreements and remaining findings. Re-review any changed head. Prioritise high-risk work and unvalidated model decisions rather than repeating completed routine checks without cause.

Evaluate the fallback on several previously reviewed PRs. Track reproduced defects, missed findings, unsupported findings and criterion coverage. Promote reusable prompts only after a successful reviewed trial. Do not claim demonstrated reliability from a model name or benchmark.

## Data and access

Source code, fictional fixtures, public requirements and sanitised diagnostics are approved context. Exclude credentials, environment secrets, production connections, identifiable customers, health reports and payment data. Remove such material from logs before sharing. Use the existing permissions and isolated test environments.

If a model or provider is unavailable, leave the handoff ready and use the other approved alternative for work within its authority. If both are unavailable, continue local checks and record the remaining review as outstanding. Never fabricate a review or make production access available to unblock it.
