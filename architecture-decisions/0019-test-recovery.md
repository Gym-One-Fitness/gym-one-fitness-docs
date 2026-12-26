# ADR-0019 — Request Test backups manually

**Accepted** · 25 December 2026 · [ADR-0018](0018-test-environment.md) · DAT-005, SEC-006, SEC-012

## Context and decision

[Test](../docs/staging.md) contains disposable fictional data. The project owner requests an encrypted volume snapshot through Railway's built-in manual control when needed, including for the recovery rehearsal. The platform performs the copy. Leave daily, weekly, monthly and continuous backups off. No automatic pre-deployment backup, GitHub backup workflow, cron service or standing recovery server.

## Alternatives and trade-offs

Scheduled backups bound potential loss but incur storage cost. A custom export adds code, credentials and another copy to protect. [Railway snapshots](https://docs.railway.com/volumes/backups) charge for incremental storage and share the source volume's fate if wiped. Retain each only for its recorded purpose. Test can lose all changes since the last usable snapshot, or all fictional data without one. There is no 24-hour guarantee or agreed recovery time.

## Consequences

Use the [restore and reset procedure](../docs/staging.md#restore-and-reset). A whole-volume restore includes web sessions and identity grants. Keep the source untouched, isolate the copy, reapply deletions and revocations, invalidate sessions and inspect pending work before any access. Require owner approval to reopen. Record measured recovery time and loss under [API #12](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/12).

## Review triggers

Revisit if a copy cannot be isolated, backup location or encryption is uncertain, limits prevent recovery or data stops being disposable. Before Production, evaluate scheduled backups, point-in-time recovery and encrypted independent exports under the [proposed recovery targets](../database/backup-and-recovery.md). Production retention, tooling and costs remain open.
