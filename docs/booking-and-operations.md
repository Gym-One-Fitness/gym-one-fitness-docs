# Booking and gym operations

**Planned requirements** · [Booking pilot](product-brief.md) · [Roadmap](roadmap.md) · [Permissions](../permissions.md)

Use one booking process for classes, personal training, blood work appointments, thermal contrast therapy and future services that follow the same steps. Keep clinical results outside booking records. The API decides eligibility and availability across mobile and web.

## v1.0 · Core booking and attendance

**REQ-010, REQ-011, REQ-018 and REQ-088.** Start with supported classes. Configure opening hours, dated exceptions, booking windows, active reservations per customer, daily limits, capacity, age, membership or pass eligibility and prerequisites by service. Explicitly allow non-members where eligible. Show the applicable terms and cancellation deadline before confirmation. Retain the policy version used and explain any later change.

| Event | Result |
| --- | --- |
| Request a place | Apply current restrictions, check customer overlap and reserve all required capacity together. A pending request is unconfirmed. Only an explicit, unexpired hold reserves capacity. |
| Confirm or expire | Confirm once before the hold deadline or release the hold and any reserved allowance once. Recheck eligibility on confirmation. A timeout leaves the client waiting for the server outcome. |
| Cancel | Record who cancelled, when and why. Distinguish customer withdrawal, trainer unavailability and gym cancellation. Release the place once and notify affected people privately. Keep the cancelled item visible in history. |
| Check in for a session | Record arrival and whether it was late. A gym visit alone cannot mark class attendance. A walk-in needs an eligible confirmed place before attendance can be recorded. |
| Finish a session | Close the roster and distinguish attended, completed, missed and unresolved records. Reconcile unresolved attendance before marking a no-show. Preserve corrections with actor, reason and time. |

The administrator operates the launch roster on web. Mobile customers can refresh after an interruption and see the confirmed outcome. Enforce capacity and unique customer bookings even on retries, competing walk-ins or authorised exceptions. An older app must show uncertain outcomes as pending and refresh before offering another action.

## v2.0 · Schedule changes and exceptions

- **Resources (REQ-073, REQ-074).** Reserve trainer, room and equipment together. Include setup, cleaning and turnaround in resource time. Check customer preparation and recovery intervals separately using approved service rules. Check qualifications, leave, sickness, holidays and exceptional opening hours. A substitute must meet the same requirements. Restrict trainer edits to assigned work.
- **Series and moves (REQ-045, REQ-046).** Let customers change one occurrence, future dates or the remaining series. Preserve completed dates and show each outcome. Use gym-local time across clock changes. Flag ambiguous or missing times. Check membership validity on each date and review affected reservations when eligibility changes. Secure the replacement before releasing the original.
- **Transfers (REQ-089).** Disable until permitted for the service. Require recipient acceptance, fresh eligibility and a valid allocation of payment or credits. Respect queue priority. Keep the original booking on failure. Never transfer private forms or preparation answers.
- **Waiting lists (REQ-048).** Keep one entry per customer and occurrence. Propose earliest eligible request first with a stable tie-breaker. Hold the offered place until the stated deadline. Recheck eligibility at acceptance. On decline, expiry or ineligibility, release once and offer to the next eligible person. Stop offers when the session closes. Log skips and handle delayed notifications without extending expired offers.
- **Attendance and appeals (REQ-089).** Reception and assigned trainers can mark attendance within scope. Show the member the late cancellation or missed session, applicable rule, consequence and review route. An authorised reviewer can uphold, waive or reverse a decision with a reason. Give temporary restrictions an end date and preserve access to existing bookings and appeals. Never penalise a customer for gym or trainer cancellation.

## v2.0 · Facility and incident workflows

| Workflow | Required behaviour |
| --- | --- |
| Fault and servicing (REQ-041, REQ-078) | Link reports to an asset or area. Assign an owner and priority. Track servicing dates, overdue work, repair history and the next inspection. Flag duplicates without losing the original reports. |
| Inspections (REQ-090) | Schedule recurring checks with a checklist version, responsible person and due date. Record pass, failure or incomplete status per item. Escalate missed checks. Link failures to corrective work and block affected resources where required. |
| Incident review (REQ-091) | Record time, location, category, severity, reporter and minimum necessary details. Assign a reviewer, record escalation and follow-up deadlines, then close with evidence or reopen with a reason. Restrict identities and evidence to authorised reviewers. Keep sensitive details out of public notices, general maintenance tickets, logs and exports. |
| Closure (REQ-092) | Block an asset, room, service or whole site for a dated or open-ended interval. Stop new reservations and offers immediately. Review affected holds, bookings, series, staff and classes. Offer qualified cover or relocation, otherwise reschedule or cancel. Respect other active blocks when reopening. |
| Recovery (REQ-092) | Require an authorised release after inspection or repair. Record reviewer, time and evidence. Recalculate availability without reviving cancelled bookings. Notify affected customers and retain a list of failed deliveries for follow-up. |

For planned bulk changes, preview affected counts and consequences before confirmation. An urgent block can take effect before individual cases are resolved. Recheck the affected set on execution. Track each outcome so interrupted work resumes without duplicate messages, lost bookings or repeated credits. Send only the public reason and next steps. Keep a manual contact route during the pilot.

## v3.0 · Charges and restoration

Apply [financial controls](payment-and-finance.md) and [membership rules](membership-management.md) to late fees, missed sessions, refunds and credits. Show consequences before cancellation. Use only approved terms. Check pending disputes and prior adjustments. Restore the correct allowance, voucher or payment portion once after a cancellation or successful appeal. A late payment after hold expiry cannot displace a confirmed customer. Route unmatched outcomes to review.

## Release checks and open decisions

- **v1.0** — Race a walk-in with the last mobile place. Retry after a lost response. Show that scanning into the gym leaves the session roster unchanged.
- **v2.0** — Race acceptance against offer expiry and a closure. Test a series across a clock change and membership expiry. Interrupt a bulk cancellation and resume it. Verify an unrelated trainer cannot read an incident and an unresolved block survives a repair.
- **v3.0** — Replay an upheld appeal and a cancelled paid service. Verify one correction across the roster, financial history and credit balance.

Gym One must approve service limits, age and preparation rules, hold durations, transfer eligibility, queue priority, late arrival and no-show thresholds, appeal periods and penalties. Confirm who handles incidents, escalation deadlines, evidence retention, inspection schedules, closure authority and reopening criteria. Keep discretionary charges and transfers disabled until approved.
