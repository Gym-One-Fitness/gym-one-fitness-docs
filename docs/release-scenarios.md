# Release scenarios and open decisions

[Requirements](../requirements.md) · [Roadmap and coverage](roadmap.md#requirement-coverage) · [Delivery plan](delivery-plan.md) · [Threat model](threat-model.md)

These are proposed tests for planned features. Use the [Foundation handoff](foundation-readiness.md) for software that can be exercised now. The examples use fictional records and isolated services. They leave prices, eligibility, scoring, retention and other business decisions with the gym.

## How to use a scenario

Pick the earliest milestone that implements the behaviour. Copy the relevant steps into the [engineering ticket](templates/engineering-ticket.md) and name the exact contract, fixture, expected change and records that must remain untouched. Use a fixed clock when an outcome depends on time. Check persisted records as well as the screen. Record build IDs, observed results and sanitised evidence. Keep a case unverified if the necessary interface, device or integration is unavailable.

Use two fictional customers, A and B. Give each only the access required for the case. Reuse A on a second device to test conflicts. Use a separate operator account for staff actions. Never grant an extra permission to make a test pass.

## Accounts, profiles and access

**v0.2–v0.3 → v1.0** · REQ-001, REQ-002, REQ-007, REQ-008, APP-005, APP-006, AUTH-020–AUTH-026, WEB-008

1. Register A without a membership. After verification, check that A can browse permitted services but cannot enter the gym or claim an existing membership by matching an email address. Repeat through an unlinked sign-in provider. Check that B’s history and access stay unchanged.
2. Change an agreed profile field on one client and reopen the same account on another. Check the value against the server. Interrupt a second save, switch to B and return to the previous screen. Neither the pending value nor a late response for A may appear in B’s view.
3. Invite a staff member, revoke the invitation and try to use it. Confirm no privileges were added. With a fresh invitation, verify that privileged work requires MFA. Withdraw a grant during an active session and retry the action. Check the refusal, unchanged business record and audit event.
4. Repeat a password reset with the same link. Only the first attempt can succeed, and enrolled MFA must survive. Check the [session and recovery cases](../authentication-and-security.md#acceptance-checks) on each supported client.

Use [docs #10](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/10) to agree launch policies and support routes. [Docs #11](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/11) owns compatibility examples. Keep profile fields in the relevant future contract; the [Foundation read](../contracts/README.md#foundation-account-read) returns only the account ID on success.

## Workouts and progress

**v0.4–v0.7 → v1.0** · REQ-003, REQ-004, REQ-013, REQ-014, REQ-020, REQ-022–REQ-024, REQ-026, OFF-001–OFF-004

Start with an available exercise, a saved routine and a completed session for A. The [workout schema](../database/schemas/workouts.md) proposes stable entry IDs and versioned targets. The [mobile guide](mobile-completeness.md) covers interruptions and upgrades.

| Exercise | Expected result and evidence |
| --- | --- |
| Duplicate the routine, change a target and open the earlier session. | Only the copy changes. Check the original plan, completed sets and their units. Confirm text instructions are usable without playing media. |
| Go offline, record a set, start a rest timer, background the app and restart it. | Reopen the same workout with saved values and visible pending state. Check elapsed time against the test clock. A failed local write must be distinguishable from a saved entry. |
| Reconnect, allow the server to commit, then interrupt the reply. Restart and retry the same change. | Compare local and server history. Expect one workout, one copy of each set and no duplicate contribution to progress. Clear pending state only after confirmation. |
| Edit the same saved set differently on two devices before reconnecting. | Preserve both edits for resolution. Show which change is pending. The resolution rule for each field is still open. A test must detect silent loss even before the gym selects the rule. |
| Switch to B or revoke A's access before reconnecting. | B can neither read nor upload A's entry. Recheck A's permission before upload. On voluntary sign-out, cancelling the discard warning preserves unsent work. |
| Change display units and revisit the measurement, goal and personal record. | The source value, source unit and date survive. Compare the result with the original entry. Replaying a sync cannot create a second personal best for the same set. |

**To agree:** the gym and product owner need to define exercise content ownership, recorded fields, timer behaviour after interruption, personal best rules and correction of historical records. Engineering needs agreed conflict examples and supported app versions before publishing a sync contract.

## Booking, entry and communications

**v0.8–v0.9 → v2.0** · REQ-009–REQ-011, REQ-015, REQ-048, REQ-060, REQ-088, WEB-009, OFF-003

1. Publish one fictional session with one place. Confirm A and B are both eligible. Race two requests against the same test database from the supported booking surfaces. Record one confirmation, one refusal, one roster entry and zero debits for the losing customer. If credits apply, confirm exactly one debit for the winner. Retry after a lost reply and compare the booking reference and balances.
2. Scan the winner's card in a simulator and interrupt the result before an authorised operator tries the assisted route. Reconcile the attempt. Check for one gym visit and unchanged session attendance until the separate attendance action. Use the [entry checks](../contracts/README.md#entry-and-recurring-payments) before planning a hardware trial.
3. Send a reminder to a local test receiver. Interrupt acknowledgement after it accepts the message. Retry with the same event, recipient and channel. Verify one logical delivery and one [notification centre](../database/schemas/notifications.md) entry. Cancel the booking, then open the reminder. Recheck the signed-in account and show the current booking state. Refusing push permission must leave the in-app route available.
4. When waiting lists arrive, race an offer acceptance against expiry or a closure. Check the authoritative roster, available capacity, pending offers and any reversal. Use the [service rules](booking-and-operations.md#release-checks-and-open-decisions) once the gym has agreed them.

Until ownership, scanner support and eligibility are verified, follow the [discovery register](migration.md#v01-discovery-register). Existing operators retain responsibility for live workflows.

## Reception and operational handover

**v2.0** · REQ-041, REQ-046, REQ-062, REQ-073, REQ-074, REQ-090–REQ-092, WEB-005, WEB-006, DAT-006

- **Shared reception device.** An operator opens A’s support case and signs out. Sign in as another operator with narrower access. Use Back and reopen the link. Check that the earlier customer details remain hidden. A customer-facing equipment report must not expose restricted incident notes.
- **Room closure.** Book an appointment with a trainer and room, then try moving it to an unavailable slot. Verify the original reservation survives. Close the room during a second attempt. Check affected sessions, eligible cover and outstanding inspection restrictions before any authorised reopening.
- **Interrupted import.** Use the [migration stages](migration.md#migration-stages) with a fictional snapshot. Pause and repeat the import, then introduce one mismatched roster count. Keep the previous writer active and billing unchanged. Record the discrepancy, rollback authority and the staff decision for that workflow on [docs #20](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/20).

## Memberships, money and public pages

**v3.0** · REQ-064–REQ-068, REQ-070, REQ-075, REQ-080–REQ-087, REQ-093, DAT-007, WEB-003

Use isolated provider fixtures. Give A an existing agreement, a dated change and one collection obligation. Give B no access to these records.

- Reprice a plan after opening a quote. Check which version the customer sees, require a fresh preview when the quote is stale and preserve existing agreed terms. See [membership checks](membership-management.md#delivery-checks).
- Deliver the same fictional collection event twice, then deliver an earlier event late. Compare the agreement, obligation, attempt history, entitlement and journal. Reconcile against the provider fixture before another attempt. Preserve one collection schedule through the [billing handover](migration.md#billing-handover).
- Retry a permitted refund after losing its response. Check the available refund amount, document history, credits and settlement. Verify a second operator cannot refund more than the remaining eligible amount. B must be unable to retrieve the documents.
- In a test deployment, replay the [public URL inventory](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/28). Check old links, approved prices, joining terms and opening hours. Verify portal routes, callbacks and mobile links still reach the intended destination. Rehearse reverting the public pages without changing account or billing data.

Review [financial decisions](payment-and-finance.md#decisions-for-gym-one-and-its-accountant) with the gym and accountant. Leave fees, grace periods, refund authority and accounting treatment open until agreed.

## Coaching and private records

**v4.0** · REQ-019, REQ-021, REQ-025, REQ-027–REQ-034, REQ-059, PRI-006, PRI-007, MOB-004

| Starting point and action | Evidence to collect |
| --- | --- |
| A trainer assigns a programme to A, then revises it after A completes a session. | The original session keeps its targets. Verify the new schedule and confirm the trainer cannot access B by changing an identifier. |
| A shares a selected metric, then withdraws access while the trainer is viewing it. | Deny the next read or export. An assignment cannot restore the grant. Check that private photos, journals, unrelated measurements and clinical results remain outside the response. |
| A logs two meals, edits one portion and completes a screening form. | Recalculate the daily totals from the saved portions. Check that the roster contains no meal details or screening answers. Verify that changing an appointment leaves the private journal intact. |
| A disconnects an import source during a repeated delivery. | Verify withdrawal on the next request, count the original workout once and keep manually entered history distinct. Source matching and correction rules need approval in [docs #38](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/38). |
| Use two appointments for A and one for B. Mark one fictional result as released and one as pending, then replace the released version in the fixture. | Only A with fresh verification can retrieve the current released version. Deny the stale link, B, the trainer and the administrator. Keep incompatible units separate and preserve original ranges. Check access audit events without recording values. |
| End a trainer assignment while a message is queued. | Recheck the assignment before delivery. Do not disclose private content in a notification. Keep history access unresolved until safeguarding and retention rules are agreed. |

Follow the [permission matrix](../permissions.md#coaching-and-private-records). The fixture does not grant any role the power to release clinical reports. [Docs #35](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/35) and [docs #36](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/36) track sensitive data handling and the report release process.

## Community, rewards and reporting

**v5.0–v6.0** · REQ-005, REQ-006, REQ-036, REQ-039, REQ-050, REQ-052–REQ-058, REQ-061, REQ-063, REQ-069, REQ-076, PRI-002, MOB-003

- **Visibility.** A joins a challenge and B stays private. Compare the leaderboard, a shared milestone and direct links before and after a block or audience change. Keep B's private activity out of the ranking. Check the reporting route and moderator scope. Agree scoring, ties, age limits and moderation responsibilities before enabling participation.
- **Awards and shop.** Replay one eligible activity and verify a single award. Race two [redemptions](../database/schemas/gamification.md) against a balance sufficient for one. Check the cost displayed, ledger, order and remaining balance. Retrying collection of the same item must not issue a second item. Product eligibility and reversal rules remain open.
- **Referrals and passes.** Retry a qualifying referral after a lost response. Check for a single reward without exposing the referred person’s membership history. In a separate wallet test, suspend the membership and present a previously issued pass to a simulator. The server must refuse entry even if the pass has yet to refresh.
- **Feedback and announcements.** Show the audience before a review and the identification policy before a survey. Send a targeted announcement to a fictional sink. Check that an excluded account cannot retrieve it and recipients cannot see the distribution list.
- **Reports.** Compare a known set of visits, cancellations and corrections with [aggregate reports](../database/schemas/reporting.md). Rebuild the same period and compare totals, time zone, cut-off and refresh date. Agree the definition of each metric and how to suppress identifying small groups. Exclude clinical data.
- **Demonstrations.** Rebuild an isolated demo from fictional fixtures. Confirm it cannot reach live providers or member records. Review licensing, branding and support before offering it to another gym. [One site](../architecture-decisions/0010-single-gym.md) remains the product assumption.

## Decisions before using real data

These are proposed responsibilities for review. Record who accepted each decision, its date, affected workflows and where the restricted evidence is kept. Keep unresolved items visible in the [privacy policy](../privacy-policy.md) and [terms](../terms-of-service.md) drafts.

| Decision | Owner or follow-up | Verification before use |
| --- | --- | --- |
| Operating entity, territory, age and guardian rules, contact and complaint routes | Gym owner and legal adviser · [docs #10](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/10) | Check the same approved wording before registration and in settings on both clients. Test refusal of an optional choice independently of required terms. |
| Purpose, lawful basis, sensitivity, recipients, retention and disposal for each data category | Privacy lead and service owner · PRI-001–PRI-007, DAT-001–DAT-004 | Trace one fictional record from collection to access, correction, export and deletion, including processors, caches and backups. Revoke an export before download. Confirm account deletion and membership cancellation are explained separately. |
| Authorised systems, suppliers, costs and handover authority | Gym operations and finance · [discovery](migration.md#discovery) and [pilot rules](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/12) | Identify a single writer for each workflow. Reconcile differences and rehearse a safe stop before switching. |
| Devices, accessibility, performance and recovery objectives | Product and engineering leads · [pilot](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/13) | Agree devices, browsers, load, network conditions and thresholds first. Record actual [assistive technology](../design/README.md#manual-acceptance) and [restore](../database/backup-and-recovery.md) observations. Keep unmeasured outcomes open. |
