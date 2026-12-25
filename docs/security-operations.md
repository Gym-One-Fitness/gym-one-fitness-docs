# Security operations and incident response

**Agreed requirements · implementation pending.** Apply [security controls](../authentication-and-security.md#data-protection-and-operations) to every environment. Use fictional accounts in rehearsals. Keep evidence, sensitive contact details and secrets outside issues, builds and source control.

## Before live use

| Accountable function | Required preparation |
| --- | --- |
| Gym owner | Name an incident lead, deputy, authorised recovery contacts, escalation route and member support channel. Confirm who may stop services and approve reopening. |
| Engineering operator | Inventory systems, service identities, providers, contact routes, dependencies, recovery keys and expiry dates. Document safe isolation, revocation, rollback and restoration for each. |
| Privacy lead | Maintain the data and retention register, incident log, reporting procedure and approved notification templates. Confirm jurisdiction, decision authority and deadlines with qualified advice. |
| Duty manager | Rehearse assisted entry, service interruptions and communication without disclosing member information. Record who reconciles temporary records. |

These responsibilities use the existing four application roles where access is needed. A solo engineer may cover several functions. Arrange a separate authorised business contact for exceptional recovery of the sole administrator. Confirm named owners and alternatives before going live.

## Respond to an incident

1. **Recognise and escalate.** Treat suspected misuse of privileged access, unintended disclosure, a wrong-owner report or uncontrolled payments as urgent. Alert the incident lead and affected service owner immediately. Record discovery time, known facts, scope and potential harm in a restricted case.
2. **Contain.** Limit affected access, revoke sessions and integration credentials, suspend jobs or disable a feature. Keep independent support and recovery routes available. Preserve necessary evidence and log each decision, actor and time.
3. **Assess.** Identify affected people, data, processors and time window. Have the privacy lead assess notification duties, deadlines and communications from the time of awareness. Record the rationale even when reporting is unnecessary. Follow the applicable [ICO breach guidance](https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/) where UK rules apply.
4. **Recover.** Remove the cause, rotate affected keys, restore in isolation where needed and repeat negative access tests. Reapply deletions and revocations. Reconcile external transactions and queued work before reopening. Obtain recorded approval from the incident lead and service owner.
5. **Follow up.** Communicate outcomes through verified channels, record remaining risk, assign corrective actions and repeat the failed scenario. Share only sanitised lessons in project tracking.

## Continuity exercises

| Failure | Immediate response | Evidence before resuming |
| --- | --- | --- |
| Compromised account, lost MFA or unavailable administrator | Lock affected sessions and use the [verified recovery process](../authentication-and-security.md#account-and-workforce-lifecycle). | Prior sessions fail. A verified operator can administer the gym. A former worker cannot. |
| API, database, identity or gym network outage | Mark unconfirmed actions pending. Allow previously saved workouts under offline policy. Use the approved reception continuity route. Never grant entry from stale eligibility alone. | Verify sign-in, booking, attendance and pending sync against authoritative data. Reconcile each assisted visit once. |
| Payment provider interruption | Pause uncertain retries. Keep references and outstanding amounts visible to authorised staff. | Reconcile provider activity and confirm one collection per obligation before [resuming billing](migration.md#billing-handover). |
| Worker or notification outage | Bound retries, isolate exhausted jobs and alert the operator. Monitor queue age and notify affected users through an approved alternative when necessary. | Recheck access and relevance before replay. Prevent duplicate messages, expired reminders and duplicate business effects. |
| Incorrect release or exposed credential | Stop promotion, isolate the integration, rotate credentials and use the tested compatible release. | Verify key rollover, revoked access, database compatibility, health checks and the prior supported mobile client. |
| Incorrect health record or file disclosure | Withdraw affected versions and download access. Halt further release, preserve minimal evidence and contact the approved source and privacy lead. | Verify the owner, appointment, provenance and corrected revision. Check old links fail and affected people receive appropriate support. |

Use the [database recovery rehearsal](../database/backup-and-recovery.md) for data loss. Measure downtime and lost work against approved targets. Rehearse before launch, major migrations and changes to recovery procedures.

## Release safeguards

- Require isolated environments, least-privilege CI credentials, protected secrets, dependency updates and vulnerability, secret, static code and image checks. Record remediation ownership and any accepted exceptions. Keep production credentials out of untrusted jobs.
- Follow the [branch map](git-workflow.md#branches). Promotion to the [Test environment](staging.md) is a separate approval step after reviewed changes reach the application's `dev` branch. Verify migrations, rollback and smoke tests. Rehearse infrastructure changes from version-controlled definitions. Production promotion requires the owning repository's reviewed, pinned manifest under [release manifests](release-manifests.md); promotion to Test does not require a manifest. Missing, mismatched or drifting manifest evidence stops Production promotion.
- Monitor sign-in failures, unusual role changes, abnormal exports, denied sensitive access, scanner errors, duplicate charges, queue delays, service availability and certificate expiry. Set thresholds, on-call coverage and escalation time limits before enabling each service. Test alert delivery without real customer details.
- Record credential owners, rotation and revocation tests in the [environment inventory](staging.md). Protect audit records from runtime edits and deletion. Restrict readers, detect tampering and retain only approved fields for the agreed period.
