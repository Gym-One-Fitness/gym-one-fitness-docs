# Granular permissions

**14 December 2026 · Design for implementation** · [Role matrix](authentication-and-security.md#permission-matrix) · [ADR-0017](architecture-decisions/0017-permissions.md)

A receptionist can look up a membership without being able to issue a refund. A trainer can manage an assigned class without seeing every attendee’s workout history. An administrator can manage accounts without reading anyone else’s clinical reports.

The four roles, multi-role accounts and scoped checks are agreed. The catalogue below translates those decisions into API actions. New permission names and the precise staff defaults are proposed for gym review. Until approved, leave undecided access disabled. This document grants no live privileges.

## How to read the catalogue

- **Own** applies in the personal context to the verified owner’s records. A staff member, trainer or administrator uses this context for their own membership. Personal rights never extend to another customer.
- **Role** permits the action within that role’s approved duties. All record, field, session and business rules still apply.
- **Assigned** requires a current assignment to the specific client or session. **Shared** additionally requires the customer’s current permission for the requested data.
- **Grant** requires an explicit, active administrator grant for that action and scope. It cannot be delegated onwards.
- **—** denies the action in that context. Even an administrator cannot grant an action outside the recipient’s role ceiling.

Each row is independent. Reading a payment does not permit refunding it. A permission ending in `.manage` covers only the listed operations. Never infer additional rights from a name prefix. Unknown actions are denied.

## Customer records and memberships

| Permission | Customer | Trainer | Staff | Admin | Scope |
| --- | --- | --- | --- | --- | --- |
| `profile.manage` | Own | — | — | — | Edit personal fields. Verify email and credential changes separately. |
| `sessions.manage_own` | Own | — | — | — | Review devices and end one or all personal sessions. |
| `data.export` | Own | — | — | — | Require fresh proof and verify ownership again on download. |
| `data.delete_request` | Own | — | — | — | Start verified erasure. Explain any continuing membership or payment obligations. |
| `customers.search` | — | — | Role | Role | Return only the fields required to identify a customer for the authorised task. |
| `customers.update` | — | — | Grant | Role | Edit permitted operational fields only. Exclude credentials, roles and medical details. |
| `memberships.claim` | Own | — | — | — | Link an existing membership after independent proof under AUTH-026. |
| `customers.resolve_link` | — | — | Grant | Grant | Review conflicting claims with independent proof and audit corrections. Exclude credential and role changes. |
| `memberships.read` | Own | — | Role | Role | Check status and benefits. Exclude payment instruments and private history. |
| `memberships.manage` | Own | — | Role | Role | Apply eligible plan changes and freezes. Exclude cancellation, price overrides and financial adjustments. |
| `memberships.reinstate` | Own | — | Grant | Role | Request or apply eligible reinstatement after checking restrictions and current terms. Exclude debt write-offs. |
| `memberships.agreement_read` | Own | — | Grant | Grant | Read the applicable terms and acceptance evidence for a verified case. |
| `memberships.extend` | — | — | Grant | Grant | Record the approved reason and revised dates. |
| `memberships.complimentary` | — | — | Grant | Grant | Issue or revoke a bounded complimentary term with a reason. |
| `memberships.cancel_immediately` | — | — | Grant | Grant | Require cancellation authority and a documented exception. Exclude refunds. |
| `memberships.cancel` | Own | — | Grant | Role | Schedule or withdraw cancellation under policy and confirm the effective date and financial impact. |
| `plans.manage` | — | — | — | Role | Publish plan versions, prices and benefits without rewriting existing agreements. |

Registration alone does not confer membership benefits. A verified non-member may use eligible personal features. A frozen or expired membership does not by itself remove account history. A suspended account follows the [account state rules](authentication-and-security.md#account-and-membership-states).

## Bookings, entry and operations

| Permission | Customer | Trainer | Staff | Admin | Scope |
| --- | --- | --- | --- | --- | --- |
| `bookings.manage` | Own | Assigned | Role | Role | Create, read, move or cancel eligible bookings. Trainer scope is the assigned session. |
| `bookings.override` | — | — | Grant | Grant | Allow a specific approved policy exception in addition to booking authority. Preserve capacity, ownership and resource constraints. |
| `rosters.read` | — | Assigned | Role | Role | Display attendees and necessary booking status. Omit screening answers and health documents. |
| `bookings.review` | — | — | Grant | Role | Review no-shows and appeals with reasons. Financial corrections require separate authority. |
| `operations.inspect` | — | — | Grant | Role | Record assigned inspections and servicing evidence. Exclude reopening. |
| `operations.incident_report` | — | Assigned | Role | Role | Submit a restricted report without gaining access to other reports. |
| `operations.incident_review` | — | — | Grant | Grant | Review assigned incidents, manage evidence and record escalation or closure. |
| `operations.close` | — | — | Grant | Role | Block affected facilities. Require separate booking authority for bulk changes. |
| `operations.reopen` | — | — | Grant | Grant | Verify release evidence and remaining restrictions before restoring availability. |
| `attendance.record` | — | Assigned | Role | Role | Record attendance for a session. Gym entry is a separate operation. |
| `access.card` | Own | — | — | — | Display the caller’s valid membership card and visit history. Entry still needs server confirmation. |
| `access.manual_check_in` | — | — | Grant | Role | Verify eligibility and record operator and reason. Reconcile uncertain scanner outcomes once. |
| `access.correct_visit` | — | — | Grant | Role | Record a reasoned correction and preserve the original event. |
| `services.manage` | — | — | Grant | Role | Configure service availability, eligibility and preparation instructions. |
| `schedules.manage` | — | Assigned | Grant | Role | Trainers maintain their own availability. Publishing shared slots requires staff or administrator authority. |
| `resources.manage` | — | — | Grant | Role | Configure rooms and equipment, resolve conflicts and unavailable periods. |
| `support.manage` | Own | — | Role | Role | Customers see their own cases. Operators see permitted cases without access to unrelated records. |
| `content.publish` | — | — | Grant | Role | Publish authorised notices and public content. |
| `features.manage` | — | — | — | Role | Change approved feature settings. Enabling a feature never changes its permissions. |

## Coaching and private records

| Permission | Customer | Trainer | Staff | Admin | Scope |
| --- | --- | --- | --- | --- | --- |
| `workouts.manage` | Own | — | — | — | Manage personal routines and logs. Recheck access on offline synchronisation. |
| `exercises.manage` | — | Role | Grant | Role | Maintain the exercise library without access to customer history. |
| `programmes.publish` | — | Role | Grant | Role | Publish reusable programmes without accessing personal records. |
| `programmes.assign` | — | Assigned | — | — | Assign a programme version to a current client. |
| `progress.read` | Own | Shared | — | — | Limit trainer reads to the specific shared metrics. Exclude clinical results and private photos. |
| `assessments.record` | — | Shared | — | — | Record authorised fitness assessments for assigned customers only. |
| `coaching.message` | Own | Assigned | — | — | Require current participants, an active assignment and safeguarding checks. Recheck before sending. |
| `sharing.manage` | Own | — | — | — | Grant or withdraw optional sharing by recipient and data category. |
| `wellness.manage` | Own | — | — | — | Manage own nutrition, journal, measurements, photos and permitted imports. Check each data type separately. |
| `health.documents.manage` | Own | — | — | — | Manage personal uploads subject to file checks. Uploads cannot become provider-issued results. |
| `health.reports.read` | Own | — | — | — | Require fresh proof, verified ownership and a released, current report version on each online retrieval. |

Training assignments, booking access and general sharing cannot authorise clinical report access. No standard role can issue, correct or release provider results. Those operations stay disabled pending the [approved provider workflow](authentication-and-security.md#health-reports-and-private-files). Screening completion status and response contents need separate checks.

## Finance and administration

| Permission | Customer | Trainer | Staff | Admin | Scope |
| --- | --- | --- | --- | --- | --- |
| `payments.read` | Own | — | Grant | Role | Read permitted transaction details and receipts. Exclude bank credentials. |
| `payments.request_refund` | Own | — | — | — | Submit a request and follow its status. |
| `payments.refund` | — | — | Grant | Role | Issue an approved refund against the original transaction within the remaining refundable amount. |
| `payments.adjust` | — | — | Grant | Role | Append a reasoned adjustment within delegated limits. Preserve original entries. |
| `credits.adjust` | — | — | Grant | Role | Record a manual debit or credit with a reason and a unique operation reference. |
| `payments.method_change` | Own | — | — | — | Require fresh proof and verified provider confirmation for a replacement method. |
| `payments.disputes` | — | — | Grant | Grant | Manage assigned cases and restricted evidence. No refund authority. |
| `payments.reconcile` | — | — | Grant | Grant | Match settlements and investigate variances. Exclude balance changes. |
| `payments.approve_exception` | — | — | Grant | Grant | Independently review a refund, correction or write-off within approved limits. Deny self-approval. |
| `reports.financial.close` | — | — | Grant | Grant | Sign off a reconciled period and preserve its snapshot. |
| `reports.financial.export` | — | — | Grant | Grant | Require report access, fresh proof and an audited, scoped download. |
| `reports.financial.read` | — | — | Grant | Role | Read authorised financial reports. No implicit adjustment or export power. |
| `audit.read` | — | — | — | Role | Read restricted, redacted audit history. No edit or delete power. |
| `staff.invite` | — | — | — | Role | Invite staff or trainers and review, revoke or reissue invitations. |
| `staff.suspend` | — | — | — | Role | Suspend work access, revoke work sessions and start offboarding. |
| `assignments.manage` | — | — | — | Role | Assign or withdraw trainers. This grants no right to read the customer’s progress. |
| `permissions.manage` | — | — | — | Role | Review, issue, expire or withdraw grants and approved roles. No self-elevation. |
| `sessions.revoke` | — | — | — | Role | Review minimal session metadata and revoke another account’s access under authorised procedures. |

For financial adjustments, overrides and other sensitive changes, require fresh proof, an explicit target, effect, reason and audit record under SEC-009. Route exceptions outside approved limits for review. No role can bypass financial integrity rules.

## How the API decides

1. Validate the session and current account state. Apply the stricter MFA and session limits to multi-role accounts.
2. Resolve the active context against current roles. On a switch, clear the previous workspace and revalidate access. Never combine a partial grant from one role with another role’s assignment.
3. Resolve the named action and target on the server. Check scope, ownership, assignment, current sharing, membership eligibility and any required explicit grant. Deny if evidence is stale or unavailable.
4. Check fresh authentication and business limits before committing. Apply the same rules to list filters, individual fields, downloads, queued work, bulk operations and retries. Recheck authority before returning a stored result.
5. Return the minimum permitted fields. Audit sensitive outcomes without logging personal content, secrets or clinical values. Recheck on the next request even when a previously issued token remains valid.

## Grant lifecycle

Identity owns role membership. The API owns named grants. Track grant ID, recipient, role context, action, permitted scope, grantor, purpose, start, optional expiry and any applicable approval limit. Record authorisation, review, replacement and withdrawal with actor, time and reason. Never overwrite grant history.

| State | Operational effect |
| --- | --- |
| Pending | No access while identity, MFA, approval or activation is incomplete. |
| Active | Only the named action within the recorded scope and time window. |
| Expired or revoked | Deny immediately, invalidate cached decisions and check pending work. A new approval is needed to restore access. |

Only a freshly authenticated administrator may change a grant. An administrator cannot approve their own elevation. For example, a booking override requires separate authority. The gym must agree who can approve an administrator’s exception request before enabling that workflow. Review on role change, at expiry and at the gym’s agreed interval. On departure, invalidate outstanding invitations, work sessions, grants and assignments, transfer future bookings and preserve personal history. Protect the final administrator and rehearse independent recovery under AUTH-023.

## Acceptance scenarios

| Scenario | Expected decision |
| --- | --- |
| A receptionist with manual entry authority tries to correct a visit or issue a refund | Deny both unless the separate permissions and conditions are present. |
| A trainer with a personal membership changes to their personal account view | Allow their own logs. Remove client data from the view and deny access to other members’ records in that context. |
| A client withdraws progress sharing during a trainer session | Deny the next progress read and any pending export. An assignment alone cannot restore sharing. |
| A member asks for a refund | Permit an eligible request. Deny issuing or approving the payment through the customer context. |
| A grant expires after an action was queued | Recheck at execution and stop the action. Record the reason without exposing protected data. |
| An administrator tries to download a customer’s released blood report | Deny and audit. Permit only the verified owner in personal context with fresh proof. |
| A staff member with a booking exception grant tries to exceed capacity | Refuse the change even with fresh proof and a reason. |
| Two administrators concurrently try to remove the last active administrators | Preserve an authorised recovery path and reject routine changes that would leave none. |

For each permission, test an allowed actor, a denied actor, a record outside scope and a revoked or expired grant where relevant. Use fictional data and the [release threat model](docs/threat-model.md).

## Decisions before activation

The gym must confirm the staff defaults, permitted exceptions, monetary limits, review intervals and authorised reviewers. Record the approved values before enabling the affected actions. The [shared contract](contracts/README.md#security-acceptance-for-upcoming-contracts) remains authoritative for client behaviour.
