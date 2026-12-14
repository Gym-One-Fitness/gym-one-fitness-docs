# ADR-0017 — Combine roles with scoped permissions

**Accepted** · 13 December 2026 · Extends [shared identity](0004-shared-identity.md)

## Context

Reception staff need to assist members without automatically acquiring refund or reporting powers. A trainer may also have a personal membership. A customer’s decision to share fitness progress must remain independent of clinical records.

## Decision and rationale

Keep the four account roles. Allow several roles on one account. Use the [permission matrix](../authentication-and-security.md#permission-matrix) for role defaults and ceilings. Administrators may delegate named actions only within the recipient’s permitted role and scope. A limited action requires an explicit grant. Record grantor, recipient, action, scope, purpose, start, expiry where applicable, and withdrawal.

For each request the API checks the current session and account, active role context, effective permission, target record, ownership, assignment, sharing and eligibility as applicable. Require fresh proof for sensitive changes. Deny when evidence is missing or stale. A client-selected role, claim or route alone conveys no authority. Never combine partial permissions from different roles to authorise an action.

See the [granular permission catalogue](../permissions.md) for per-action checks, proposed staff defaults and test scenarios.

| Permission examples | Boundary |
| --- | --- |
| `memberships.read`, `memberships.manage`, `memberships.cancel` | Separate lookup, changes and cancellation. Personal self-service applies to the caller’s own eligible plan. |
| `bookings.manage`, `bookings.override` | Restrict trainers to assigned sessions. Require a separate grant, reason and audit for a policy exception. Preserve capacity, ownership and resource constraints. |
| `access.manual_check_in` | Check eligibility, record the acting operator and reason, and reconcile the visit once. |
| `payments.read`, `payments.refund`, `payments.adjust` | Separate viewing from issuing refunds and changing balances. Enforce approval limits, reason and original transaction. A customer may request a refund. |
| `reports.financial.read`, `audit.read` | Financial reporting requires specific authority. Audit history is administrator-only. Keep raw secrets and medical values out of both. |
| `staff.invite`, `staff.suspend`, `permissions.manage`, `sessions.revoke` | Administrator-only for workforce and other users’ sessions. Prohibit self-elevation. Users retain control of their own devices. |

ASP.NET Core Identity owns account roles. The business API owns scoped grants and resource checks. Never infer privileges from a staff profile. Keep a grant pending until activation is confirmed across stores. Deny withdrawn access immediately even while reconciliation runs. Invalidate stale decisions and recheck permissions when background work executes.

## Alternatives and trade-offs

A role alone is easy to assign but gives a receptionist too much access or creates a separate role for each duty. Unrestricted per-user grants make reviews difficult. Role ceilings plus scoped grants require extra storage and tests but keep exceptional authority visible and revocable.

## Consequences and review

Apply the stricter privileged MFA and session rules to multi-role accounts. On a context change clear the previous workspace and revalidate authority. A trainer may open their own released report only as its verified owner. No permission in this catalogue grants access to someone else’s clinical results.

Review the catalogue before adding a privileged action or automating a manual workflow. Verify positive and denied cases for every role, including lost assignments, expired grants, staff departure and personal access after offboarding. Specific staff defaults, refund ceilings and review frequency require gym approval.
