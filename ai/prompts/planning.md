# Planning

Read [issue] and [approved references]. Produce a ticket with one observable outcome, affected repositories, exclusions and dependencies. Preserve every existing criterion. Give each a stable ID, starting conditions, action, expected state and a named test or repeatable check. Flag unresolved decisions. Use the [ticket template](../../docs/templates/engineering-ticket.md).

## Ticket clarification

When clarifying a backlog ticket, check its milestone project card and move it to `In Analysis` if it is in `Backlog` or has no status yet. Read the full issue, including every comment and linked decision. Ask the owner or gym about unresolved business rules instead of inventing them, and record each answer on the issue.

Update the issue body using the template, preserving existing criterion labels and appending new checks without renumbering. Move the card to `Ready` only when the outcome and exclusions are explicit, every criterion names a test or repeatable manual check, and remaining decisions have an owner and next step. Leave the card in `In Analysis` while clarification is outstanding or blocked, and record the question and decision owner on the issue. Record the sanitised task and result under the [audit policy](../governance.md).

Whenever the ticket changes, update its GitHub issue in the same task and verify the live issue before handing off. Follow the [issue update guidance](../../docs/engineering-quality.md#keeping-the-github-issue-current).
