# <ID> — <Task>

- UTC date and status
- Initiator role, source chat and message time
- Agent, provider and model if known
- Issue, criteria, requirement IDs, decision references and related audit IDs
- Repositories, starting revisions and exclusions

## Prompt evidence

Label each request and material follow-up separately. Use Original, Redacted, Summary, Reconstructed or Unresolved. Quote only safe original wording in a fenced text block. Record decisions or uncertainty outside the quote.

## Delivery

`AI-Audit: <ID>`

Describe what changed and why. Link each commit using its full GitHub commit URL, or use the record's own trailer for a self-reference. Include non-Git changes and issue links where relevant.

## Verification

- Criterion, actual command or manual check, outcome and evidence
- Blockers, residual risk and next action
- Independent reviewer, reviewed revision, verdict and corrective work, where review was required
- Optional measured usage or cost, including source
