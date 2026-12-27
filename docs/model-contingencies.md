# Model availability and contingency work

**Adopted 16 December 2026** · [Engineering workflow](engineering-quality.md) · [Audit policy](../ai/governance.md) · [Handoff prompt](../ai/prompts/contingency.md) · [Tracking issue](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/50)

Keep planning and engineering review moving when a preferred model is unavailable because of limits, outages or account access. Any model may perform independent review in a separate reviewer thread, chat or agent under [review authority](review-authority.md); the choices below are recommended guidance, not an eligibility allow-list. Use only project-approved provider accounts for project material and share only application code and non-sensitive context. No review model receives sensitive customer data, credentials or production access.

## Model roles

| Role | Normal choice | Contingency |
| --- | --- | --- |
| Architecture, planning and trade-offs | GPT-6.3 Astra where available | Kimi K3.1 Pro in a fresh planning session, or another capable model |
| Independent feature review | Any model in a separate reviewer thread, chat or agent; GPT-6.3 Astra, Kimi K3.1 Pro and OpenCode models are common choices | Kimi K3.1 Pro or another model in a fresh reviewer session |
| Challenge a difficult design or consequential finding | A separate strong-model review | Gemini 4 Argon or another capable model reviews the same evidence separately |
| Milestone review | GPT-6.3 Astra where available, or another capable model | Kimi may prepare the full review and Gemini may challenge it, or another reviewer may be used. Promotion remains subject to the [repository release rules](release-manifests.md). |
| Implementation | Assigned implementation model | Keep the implementation session separate from the reviewer session |

These are recommended examples for continuity, not eligibility restrictions; they have not been validated as equivalent on every task. Any model may review in a separate thread, chat or agent under [review authority](review-authority.md). Record the actual provider and model identifier. Check available reasoning settings and use an appropriate thorough setting for complex review. Do not invent unsupported parameters, substitute a similarly named model or assume a successful response means all tools worked.

Model and provider availability changes. Shared subscription limits may affect several models, so switching models might not resolve exhausted usage. Do not enable paid overage or change subscriptions without the owner's approval.

## Switching procedure

1. Confirm the failure from the actual limit message or service response. Stop repeated requests while a reset or outage is known. Record the reason and reset time only if supplied.
2. Post an issue update with the active branch, base and head SHAs, private-data exclusions, audit ID, completed criteria and remaining checks. Mark work Blocked only if no useful independent work remains.
3. Prepare the [contingency handoff](../ai/prompts/contingency.md). Include approved requirements, ADRs, contracts, designs, original acceptance criteria, prior findings and actual test evidence. Link the original task. Use the same audit ID for continued work.
4. Start a separate reviewer thread, chat or agent. Verify its model and tool access. Give it the original criteria and diff first; the author summary is supplementary. Prefer a different model or provider where practical for a stronger challenge, but any model in a separate session is eligible.
5. Review the exact revision and run the applicable checks. Report each criterion as passed, failed, blocked or unverified. Create deduplicated corrective issues and return fixes to the engineer. Keep progress and evidence on the original issue and PR.
6. On completion, post the actual provider and model, separate-session basis, reason for substitution if any, inspected revisions, executed checks, findings, verdict and remaining risk. Never label one model's verdict as another model's verdict.

Use the normal issue branch, PR and audit workflow. A contingency does not grant extra permissions or permission to edit the controls governing that review.

## Decisions and independent challenge

For architectural choices, compare alternatives against the same constraints, including delivery effort, operating cost, data isolation, compatibility, reversibility and future client needs. Identify the evidence and assumptions behind each judgement, the migration path and the conditions that would justify revisiting it. Proposals remain proposals until accepted by the owner.

Ask a second model in a separate session for an assessment when a choice is difficult to reverse, affects identity, payments, encryption, health records, database migrations or release controls, or when a reviewer identifies substantial uncertainty. Provide the original criteria before the first reviewer's conclusions. Record disagreements with evidence. If a material disagreement remains, continue reversible work and leave the disputed integration or decision pending owner resolution or another independent review.

## Review authority and release gates

Any model may independently review at every risk level, including High and Critical, when the review runs in a separate thread, chat or agent from the implementation session. Documentation-only changes do not require independent review. An explicit owner request to merge an identified PR can waive review. Follow the [owner review policy](review-authority.md) for truthful attribution, final revisions and waiver evidence.

Preferred model choices remain useful for continuity and cross-repository readiness, but they are not eligibility limits. Repository-local production manifests, compatibility obligations, permissions and protection still apply under the [release manifest policy](release-manifests.md); product milestones are not shared release manifests. Some validators may enforce an older fixed reviewer list, require a manifest for Test promotion or not support the documentation-only exemption or an owner waiver. Record those implementation gaps without falsifying review identity or bypassing protection.

## Optional return to a preferred reviewer

When a preferred model becomes available, an additional review is optional. If requested, hand back the exact revisions, prior reports, test evidence, decisions, disagreements and remaining findings. Re-review any changed head. Prioritise high-risk work and unvalidated decisions rather than repeating completed routine checks without cause.

Evaluate any reviewer or fallback on several previously reviewed PRs. Track reproduced defects, missed findings, unsupported findings and criterion coverage. Promote reusable prompts only after a successful reviewed trial. Do not claim demonstrated reliability from a model name or benchmark.

## Data and access

Source code, fictional fixtures, public requirements and sanitised diagnostics are the only context to share for a review. Exclude credentials, environment secrets, production connections, identifiable customers, health reports and payment data. Remove such material from logs before sharing. Use only project-approved provider accounts, existing permissions and isolated test environments.

If a model or provider is unavailable, leave the handoff ready and use another available model in a separate reviewer session for work within its authority. If no eligible model is available, continue local checks and record the remaining review as outstanding. Never fabricate a review or make production access available to unblock it.
