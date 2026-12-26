# Backup and recovery

[Database guide](README.md) · DAT-004 · DAT-005 · DAT-007

## Foundation Test

Use [on-demand Railway snapshots](../architecture-decisions/0019-test-recovery.md) and the [isolated exercise](../docs/staging.md#restore-and-reset). Record actual loss and recovery time. Keep live integrations disconnected and use fictional controls throughout. The targets and business continuity steps below concern Production.

### Foundation rehearsal

For [API #12](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/12), the project owner requests a manual snapshot and selects a separate restore target. Restarting a container with the same volume proves persistence only. Rebuilding fictional fixtures without a usable snapshot can reset Test, but leaves recovery unverified.

| Stage | Check and evidence |
| --- | --- |
| Before restoring | Identify the backup, source revision and fresh destination by safe labels. Verify the destination cannot write to the source or contact live providers. Keep workers stopped. Record backup time, start time, recovery point, [migration histories](migrations.md#foundation-baseline), fictional control counts, pending jobs and deliberately excluded later changes. |
| After restoring the volume | Isolate the copy and replace copied credentials on the target only. Reapply subsequent deletions and revocations. Invalidate restored web sessions and identity grants. Compare each migration history, control count and pending job at the chosen point. With a fresh sign-in, check the matching active user, then verify a suspended or missing mapping denies the account read. |
| On a mismatch | Keep the target isolated, preserve the source and record which invariant failed. Investigate incompatible backup times, missing migrations, permissions or keys. Repeat on a fresh target after correction. Never relax access checks to make a restore appear successful. |
| At completion | Record the time to a verified result and the gap between the recovery point and interruption. List discrepancies and follow-up actions. Only the project owner can authorise reopening. Revoke temporary grants and confirm clean-up. Link sanitised evidence to [docs #3](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/3) and the [Foundation exit record](../docs/foundation-readiness.md#exit-evidence). |

Mark checks for unavailable features as unverified. Rehearse the additional live business workflows below as they come into scope.

## Proposed targets for review

| Objective | Starting point |
| --- | --- |
| Maximum acceptable data loss (RPO) | 15 minutes |
| Maximum time to restore service (RTO) | 4 hours from disruption to verified reopening |
| Database backups | Automated, encrypted, point-in-time recovery with 35 days of retention |
| Exercises | Quarterly and before the live migration |

Validate costs, business tolerance and achievable restore times before committing. Database recovery alone cannot recover deleted files, reverse external collections or re-establish trust in identity sessions. Include protected file versions, signing and encryption keys, configuration and a protected record of deletions since the restore point in the recovery design.

## Restore rehearsal

1. Record the incident time and last known good point. Stop affected writes, external sends and collection scheduling. Use agreed reception continuity procedures.
2. Restore into an isolated environment. Verify network restrictions and prevent restored workers from contacting live providers. Recover identity and business records to compatible points and check file references and key availability.
3. Apply deletion and revocation records that postdate the backup. Invalidate uncertain sessions. Verify that deleted users remain absent and revoked staff cannot regain access.
4. Reconcile provider events and pending charges against GoCardless before restarting any scheduler. Review credits, booking capacity, outbox delivery, visits and outstanding uploads. Do not blindly replay external effects.
5. Test sign-in, booking, scanner and reception workflows. Verify private document access with positive and negative checks. Obtain operational sign-off and resume one writer per workflow.
6. Record elapsed time, actual lost or recovered changes, missing documents, differences and named corrective actions. Repeat until targets are met. Dispose of the isolated copy under the retention policy.
