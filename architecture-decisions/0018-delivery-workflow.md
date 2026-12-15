# ADR-0018 — Track issue branches and review pinned releases

**Accepted** · 15 December 2026 · Extends [ADR-0015](0015-engineering-standards.md)

## Context

Concurrent engineering sessions need isolated changes, visible issue progress and independent evidence before integration. This supersedes the solo developer exception for direct pushes to dev.

## Decision and rationale

Use [issue branches and reviewed promotions](../docs/git-workflow.md) across the four private repositories. Squash reviewed features into dev. Review exact milestone revisions together before merging into test. Reserve main for explicit owner-approved production changes.

## Alternatives and trade-offs

Direct pushes are quick but remove the pre-integration checkpoint. A permanent release branch per version adds synchronisation work. Pinning dev heads keeps the process small while requiring a pause or renewed review when heads change.

## Consequences

Issue progress, PR checks, review evidence and audit IDs are required. Native protection is unavailable on the current private repository plan. Local safeguards can be bypassed. Keep independent verification before every merge.

## Review triggers

Revisit release branches when concurrent integrations frequently invalidate reviews. Reassess protection after GitHub plan or reviewer identity changes.
