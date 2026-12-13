# Threat model and release checks

**13 December 2026 · Design review.** These are acceptance scenarios. A passing documentation check does not prove a deployed control. Use fictional records and attach sanitised evidence to the relevant release issue.

## Assets and trust boundaries

Protect identities and session credentials, member and trainer records, attendance, payments and credits, health documents, audit history and recovery keys.

- A personal phone can be lost or offline. A reception computer serves successive people. Both send untrusted requests.
- Mobile signs in through the system browser. The [web backend](../architecture-decisions/0016-browser-sessions.md) terminates browser sessions. Only the identity service issues gym credentials. The API rechecks each operation and record.
- API, identity, worker, imports and reporting have separate [workload permissions](../database/security.md). A queued job or stored file reference confers no permission by itself.
- Treat scanners, external identity providers, health sources, messages and payment events as separate integrations. Verify their origin, permitted scope and business outcome.
- Build agents, deployment credentials, backups and operator tools can affect multiple users. Keep their access separate from application roles.

## Scenarios to demonstrate

| First applicable stage | Failure or misuse | Expected outcome and evidence |
| --- | --- | --- |
| v0.1 | The browser reopens a private page after logout or a different person signs in at reception. | AUTH-020. No previous record appears in history, caches or late responses. Reject an untrusted callback and a cross-site write. |
| v0.1 | A build or background job tries to read unrelated credentials or a production file. | SEC-006 and SEC-014. Refuse access, produce a redacted failure and verify the operator can revoke the affected credential. |
| v0.2 | A password reset, email replacement or support request could take over an account. | AUTH-021 and AUTH-022. Preserve MFA, reject reused proof, notify the verified owner and demonstrate assisted recovery without relying on the disputed channel. |
| v0.2 | Two operators remove the final administrators concurrently or the sole administrator loses access. | AUTH-023. Preserve a working administrator on routine changes. Allow emergency containment and rehearse independent audited recovery. |
| v0.2 | A multi-role trainer, departing worker or expired delegate keeps an old session. | AUTH-024 and AUTH-025. Deny the next privileged read and queued action. Show that personal records remain available only after valid personal sign-in. |
| v0.3 | An export finishes after suspension or a deleted account returns from backup. | SEC-010 and SEC-011. Recheck access on generation and download, expire the link and replay erasure decisions before reopening. |
| v0.6 | A phone reconnects after account switching, remote revocation or an interrupted upload. | AUTH-017 and OFF-004. Prevent cross-account reads and unauthorised uploads. Preserve permitted pending work, resolve edit conflicts and count one workout. |
| v0.8 | Two people claim one imported membership or a member presents a revoked card. | AUTH-026 and SEC-008. Confirm one verified claim only. Reject stale credentials, audit assistance and count a visit once after an uncertain scan. |
| v0.9 | Two clients compete for one place or a privileged override exceeds capacity. | SEC-009. Confirm one place and one eligible debit. Demonstrate rollback and prevent an override from bypassing hard limits. |
| Before v1.0 | An operator loses access, a secret leaks or an outage interrupts entry. | SEC-007, SEC-012 and SEC-014. Exercise the [incident procedure](security-operations.md), verify alerts and recovery and confirm evidence excludes personal details. |
| v2.0 | A legacy import partially completes or an old staff invitation is reused. | DAT-006 and AUTH-025. Rerun without duplicate records, roles or revived invitations. Reconcile attendance and membership access before handover. |
| v3.0 | A delayed collection event or two refund requests change the same balance. | SEC-009 and DAT-007. Verify event authenticity, deduplicate, enforce refund ceilings under concurrency and reconcile uncertain outcomes once. |
| Before the first upload or report release | An invalid upload or a report linked to the wrong appointment reaches a customer. | SEC-013 and SEC-015. Quarantine invalid files. Check two appointments, another owner, an unreleased report and a corrected version. Deny old links and audit each attempt. |
| v4.0 | A trainer loses sharing permission while a record is open or a device import runs after disconnect. | AUTH-018 and PRI-007. Deny subsequent reads and imports, clear stale views and exclude clinical reports from sharing. |
| Before messaging or community launch | A former trainer contacts a customer or a blocked member can still see private posts. | SEC-016. Enforce assignment, audience, age and block rules on subsequent requests. Verify moderator access and the reporting route. |

## Release review

The engineering owner records the build, environment, allowed and denied cases, actual outcome and remaining risk. The gym owner confirms business exceptions and continuity procedures. The privacy lead reviews new data uses and incidents. Keep an affected feature disabled if an unresolved issue could disclose private records, confer privileges or duplicate financial effects. Revisit the model after incidents, material permission changes, new providers or changes to the public site and portal boundary.
