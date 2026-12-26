# Gym One Fitness — Authentication and security

**Adopted 13 December 2026** · Applies to iOS, Android, the web app and the shared API.

Members can use the same account across devices. Routine workouts and bookings should be quick. Access to sensitive records and changes to account security require additional checks. This document defines the requirements for implementation and testing. It expands [REQ-001, REQ-002 and the app-wide controls](requirements.md) without renumbering the feature catalogue.

[Sign-in](#sign-in-and-registration) · [Recovery](#passwords-mfa-and-recovery) · [Sessions](#sessions-and-devices) · [Access lifecycle](#account-and-workforce-lifecycle) · [Permissions](#permission-matrix) · [Data protection](#data-protection-and-operations) · [Acceptance checks](#acceptance-checks) · [Open decisions](#open-decisions)

## Architecture

The diagram describes the intended sign-in paths. For v0.1, the [implemented account read](docs/architecture.md#foundation-account-request) checks a verified token, a `Customer` role and an active mapping. The client previews are local. External sign-in, browser session handling, account recovery and the full permission lifecycle require separate evidence.

```mermaid
flowchart TD
    M[Mobile app] -->|OIDC code flow with PKCE| D[Duende IdentityServer]
    W[Browser] -->|Session cookie| B[Next.js web backend]
    B -->|OIDC code flow with PKCE| D
    D <-->|External sign-in| E[Google and Apple]
    D --> I[ASP.NET Core Identity]
    I --> U[(Accounts, linked sign-ins and roles)]
    M -->|OAuth access token| A[ASP.NET Core API]
    B -->|User access token| A
    A --> P[Policy and record access checks]
    P --> S[Application services]
    S --> R[(Gym records)]
    S --> F[Protected file storage]
    A --> L[Audit log]
    D --> L
```

The diagram shows responsibilities. [Foundation Test](docs/staging.md) uses separate API and identity services. The [technology plan](technology-planning.md) tracks hosting, licensing and web session decisions.

- **AUTH-001** — Use Duende IdentityServer as the OpenID Connect (OIDC) authority. Use ASP.NET Core Identity for accounts, local credentials, verified contact details, external login associations, roles, multi-factor authentication (MFA) and recovery. The gym account ID remains stable across sign-in methods.
- **AUTH-002** — Register mobile as a public client. Use Expo AuthSession, the system browser, authorisation code flow with PKCE and registered redirect URIs. Validate the sign-in response, including state and nonce. Keep provider secrets on the server. Give the web app its own client registration.
- **AUTH-003** — Use OAuth 2.0 JWT access tokens for the gym API. Validate signature, trusted issuer, audience, lifetime and required scopes. Reject ID tokens and third-party provider tokens at the API. Check permissions separately for each requested operation and record.

## Sign-in and registration

- **AUTH-004** — Offer email and password, Google and Sign in with Apple at launch. Duende handles external sign-in. Keep Microsoft and Facebook deferred. Offer optional Face ID or fingerprint unlock for an existing mobile session using Expo LocalAuthentication, with an accessible sign-in fallback. Local unlock cannot renew an expired session or satisfy a server request for fresh authentication.
- **AUTH-005** — Collect only necessary registration details. Verify email ownership before enabling full account access, accepting a trusted verified address where appropriate. Present the terms and privacy policy, record terms acceptance separately from optional consent, offer membership linking and optional biometric setup, then complete onboarding.
- **AUTH-006** — Keep account status separate from membership status. Require proof of control before linking an existing membership. Public registration creates only a customer account. Only administrators can grant privileged roles. Follow the [staff and trainer onboarding flow](web-application.md#first-operational-workflow). Verify the invited account and enforce MFA before activating access. Audit grants, changes and withdrawals.
- **AUTH-007** — Let users review, link and unlink sign-in methods. Require fresh proof of control of the gym account and successful authentication with any new provider. Identify an OIDC login by issuer and subject together. Never merge accounts on email alone. Block removal of the last usable method, notify the owner of changes and preserve the same bookings, benefits and records.

### Account and membership states

Non-members can create a customer account from the initial release without buying a membership or receiving an invitation. Membership linking is optional during registration.

| State | Access |
| --- | --- |
| Unverified account | Verification, recovery and limited onboarding only. |
| Verified non-member | Browse services and membership options. Membership benefits require eligibility. |
| Active membership | Use the benefits of the current plan, subject to booking rules. |
| Frozen membership | Retain account and historical records. Apply the agreed freeze rules to benefits. |
| Expired membership | Retain account, history and renewal options. Expired benefits stop. |
| Suspended account | Apply the suspension restrictions across sessions even with an active membership. Preserve an appropriate support route. |

## Passwords, MFA and recovery

| ID | Requirement |
| --- | --- |
| AUTH-008 | Require at least 15 characters for local passwords, support at least 64 and allow password managers, autofill and paste. Block common and compromised passwords. Do not impose character composition rules or routine password changes. Use the supported ASP.NET Core Identity password hasher. |
| AUTH-009 | Encourage optional MFA for customers. Require MFA for personal trainers, staff and administrators, including when signing in through an external provider. Block privileged access until enrolment and verification are complete. |
| AUTH-010 | Support time-based one-time passwords (TOTP) from authenticator apps and single-use recovery codes. Replacing recovery codes invalidates the previous set. Consider passkeys later. Defer SMS authentication. |
| AUTH-011 | Send short-lived, single-use password reset links to verified email addresses. Return consistent responses regardless of whether the account exists. A password reset must preserve enrolled MFA. |
| AUTH-012 | For lost provider access, use provider recovery or another previously linked method. For lost MFA, offer a recovery code. Escalate exceptional cases to a documented identity verification process with restricted staff access and an audit trail. Notify the owner after recovery and revoke existing sessions after compromise. |

### Fresh authentication

**AUTH-013** — Require recent server-verified proof of identity for the actions below. Enforce the account’s MFA policy and check the current session and permissions again. When the proof is missing or stale, ask the user to authenticate before proceeding.

- View blood work results or export personal data.
- Change email or password, disable or replace MFA, or link or unlink a sign-in method.
- Delete an account, change privileges, modify sensitive payment details or approve a sensitive action under SEC-009.
- Access protected files, photos, screening responses or health documents under SEC-002.

Routine workout logging, workout history, timetable browsing and ordinary class bookings need no extra prompt during a valid session. A sensitive action within those flows still requires the check. Recovery follows AUTH-011 and AUTH-012 when the original credential is unavailable.

## Sessions and devices

**AUTH-014** — Use these initial limits and validate them during testing. Absolute lifetimes run from sign-in. Background refresh must not extend the absolute limit or count as user activity for privileged sessions.

| Limit | Customer | Trainer, staff or administrator |
| --- | --- | --- |
| Access token lifetime | 15 minutes | 15 minutes |
| Inactivity | 30 days without refresh | 15 minutes without user activity |
| Absolute session lifetime | 90 days | 8 hours |

- **AUTH-015** — Rotate refresh tokens on use. Detect reuse, revoke the affected token family and require a new sign-in. Coordinate concurrent refreshes on each client. Store mobile refresh tokens in Expo SecureStore, separate from workout data.
- **AUTH-016** — Allow multiple devices. Provide a **Security & Devices** page with device names, platforms, last activity, recent security events, linked providers, MFA and biometric settings. Notify the owner of a new device. Support signing out one device remotely and signing out everywhere.
- **AUTH-017** — End the selected gym sessions and revoke their refresh credentials on sign-out. Reject revoked sessions and removed privileges on sensitive requests even if the access token has time left. Recheck authorisation before uploading queued changes. Separate encrypted local data by account, warn before discarding unsynchronised workouts and clear cached personal data and credentials on local sign-out. A disconnected device can learn of remote revocation only when it reconnects.

## Account and workforce lifecycle

| ID | Required behaviour |
| --- | --- |
| AUTH-020 | Use the [Next.js Backend for Frontend](architecture-decisions/0016-browser-sessions.md) for browser sessions. Never expose tokens to client scripts. Verify callback, request origin, anti-CSRF, cache isolation and shared-device logout before portal use. |
| AUTH-021 | Give users a way to report suspected takeover and request a protective lock. Restrict unlock to verified recovery. Require fresh proof before email or factor changes, verify the new address before switching and notify the previous verified channel. Show recent security events, alert on suspicious activity and offer a safe route to challenge unexpected changes. |
| AUTH-022 | For exceptional recovery, open a restricted case. Verify the claimant through approved independent evidence, record the reviewer, decision and reason and escalate uncertainty. Do not use disputed contact details as sole proof. Revoke affected sessions, invalidate obsolete factors and recovery codes, require secure re-enrolment and notify the owner. Recovery cannot grant a new role or override suspension. |
| AUTH-023 | Provision the first administrator once through a restricted deployment operation tied to a verified individual with MFA and gym owner approval. Audit activation and disable the bootstrap path. Serialise role changes to prevent routine removal of the last active administrator. For compromise, allow immediate suspension and use a separately authorised recovery procedure with fresh identity verification, audit and removal of temporary access. Never retain a shared emergency password. |
| AUTH-024 | Apply [scoped permissions](architecture-decisions/0017-permissions.md) within the four roles. Allow multi-role accounts, separate personal and work contexts and prohibit self-elevation. Review active grants at role changes and on a defined schedule. Require fresh administrator proof for grants, revocations and changes to expiry. |
| AUTH-025 | Provide a restricted administrator view of active workforce access, grant expiry and session metadata. On departure or suspension immediately block privileged operations, revoke sessions and refresh credentials, invalidate invitations and delegated grants, remove assignments and review pending jobs. Transfer future appointments and confirm completion across stores. Preserve personal membership and history unless separately suspended. |
| AUTH-026 | Require a verified account and independent membership proof through an approved existing channel or documented staff review. A matched name, email or phone alone is insufficient. Expire and rate-limit claims, bind proof to one user and membership, consume once and audit the outcome. Quarantine ambiguous or conflicting profiles for verified resolution. Support correction of an incorrect link, revoke access and investigate prior disclosure. |

## Permission matrix

The four roles below are the complete set. The app has no dedicated healthcare provider role. This decision grants no additional permissions to existing roles.

**AUTH-018** — Deny access by default. Enforce role, location, ownership, current trainer assignment, sharing choices and membership eligibility as applicable on every API request, including downloads. A client hiding a button is insufficient. A change in sharing or assignment must affect the next relevant request.

| Action | Customer | Personal trainer | Staff | Administrator |
| --- | --- | --- | --- | --- |
| Manage own profile and log own workouts | Own | Own | Own | Own |
| Create plans for individual customers | — | Assigned customers | — | — |
| View customer progress | Own | Assigned and shared | — | — |
| Manage bookings | Own | Assigned sessions | Yes | Yes |
| Manage memberships | Own plan options | — | Yes | Yes |
| Manage services | — | — | Limited | Yes |
| Manage exercise library | — | Yes | Limited | Yes |
| Perform assisted check-in | — | — | Limited | Yes |
| Override a booking policy | — | — | Limited | Yes |
| Issue refunds or adjust balances | — | — | Limited | Yes |
| Review workforce access and revoke work sessions | — | — | — | Yes |
| Manage staff accounts | — | — | — | Yes |
| Assign privileged roles | — | — | — | Yes |
| View financial reports | — | — | Limited | Yes |
| View audit history | — | — | — | Yes |
| Read released blood work results | Own | — | — | — |

Use the [granular permission catalogue](permissions.md) to distinguish individual actions within each row. Apply [ADR-0017](architecture-decisions/0017-permissions.md) to every row. “Yes” applies within the user’s authorised scope. “Limited” requires an explicit grant for the action. “—” grants no access through that role. Personal rights belong to the record owner. For example, a trainer cannot read a client’s blood report through a training assignment.

**AUTH-019** — Separate general programme publishing (REQ-025) from assigning an individual plan. Staff may publish authorised gym programmes without access to a customer’s private workout history. Likewise, booking or administering a blood work appointment grants no report access. No existing role automatically acquires permission to upload or release clinical results.

## Data protection and operations

| ID | Requirement |
| --- | --- |
| SEC-001 | Classify public content such as hours and facilities separately from private account data such as bookings, memberships, messages and workouts. Require authentication and record-level permission for private data. |
| SEC-002 | Treat blood work, health questionnaires, progress photos and health documents as highly sensitive. Require explicit access rules, additional authentication and audited access. Keep optional sharing revocable and separate from ordinary workout sharing. Keep blood reports online only initially. |
| SEC-003 | Encrypt data in transit and at rest, including protected files and backups. Use SQLCipher for local workout data and platform-protected storage for keys. Keep sensitive details out of notification previews. |
| SEC-004 | Validate inputs, rate-limit sign-in, recovery and sensitive requests, and use progressive delays and temporary lockouts. Monitor repeated failures and unusual sign-in activity. |
| SEC-005 | Audit authentication events, recovery, provider and factor changes, role changes, session revocations and sensitive record access. Record actor, action, time, outcome and appropriate record references. Exclude credentials, tokens, recovery codes, message contents and health values from logs. Restrict access and define retention. |
| SEC-006 | Separate development, testing and production environments. Keep production secrets and private signing keys out of repositories and client bundles. Use a managed secret store, scan dependencies, maintain supported versions and test encrypted backup restoration without reviving deleted accounts. |
| SEC-007 | Protect audit integrity with append-only runtime access, restricted reviews and tamper alerts. Record target, actor, time, outcome, action, reason and correlation reference for overrides, recovery, grants, revocation, adjustments and exports. Audit sensitive reads without recording their contents. |
| SEC-008 | Define QR issue, expiry, renewal, replacement and immediate revocation. Validate scanner identity, card validity and current eligibility on the server. Reject misuse, deduplicate attempts and reconcile uncertain outcomes with assisted entry. Provide an audited alternative for members without a working phone. |
| SEC-009 | Require explicit confirmation of the target and effect of sensitive actions. For overrides, refunds, manual credits, adjustments and bulk changes require specific authority, fresh proof, reason and an audit record. Enforce approved limits, prevent duplicate effects and reconcile provider events and concurrent changes. Hold exceptions outside delegated authority for review. |
| SEC-010 | Require fresh proof for personal exports. Limit each export to its authorised subject and approved fields. Recheck access before processing and delivery. Use private, expiring and revocable downloads, remove temporary copies and audit requests and retrieval. Keep download credentials out of messages and logs. |
| SEC-011 | Before collecting a category, approve purpose, source, owner, access, processing basis, retention period, disposal and exceptions. Track consent separately from contractual acceptance. Verify deletion across processors, file versions, caches and restores. Reconcile remaining billing obligations without silently cancelling a membership. |
| SEC-012 | Maintain the [incident and continuity plan](docs/security-operations.md). Assign contacts, alert thresholds, response and notification duties, outage alternatives and reopening authority. Exercise account compromise, improper disclosure, provider outages and rollback before live use. |
| SEC-013 | Validate uploads against approved formats, detected file type, size and quotas. Quarantine until private scanning succeeds. Reject invalid content, remove unnecessary metadata, use generated storage identifiers and keep files outside public hosting. Authorise each retrieval and apply version-aware deletion. |
| SEC-014 | Enforce least privilege for jobs, deployments and service identities. Automate dependency, secret, code and image checks. Inventory and rotate keys, certificates and credentials. Test emergency revocation, deployment rollback, supported client versions and safe suspension of affected integrations. |
| SEC-015 | Apply the [health release checks](#health-reports-and-private-files) before accepting provider data. Prevent sensitive values and links in logs, analytics, crash reports, notifications, public caches and offline workout data. |
| SEC-016 | Agree minimum age, eligibility and any guardian verification before registration opens. Apply safeguarding rules to staff messaging and end contact rights on assignment withdrawal. Before community launch provide reporting, blocking, audience controls, moderation and an appeal route. Keep marketing consent and unsubscribe choices separate from service notices. |

## Health reports and private files

Before collecting health data, name a governance owner, document processing grounds and applicable additional conditions, screen for a data protection impact assessment and complete the required privacy review. Include wellness data, fitness imports and any measurements that reveal health information. Record the decision and any conditions before enabling the feature.

1. Approve the source, permitted format, verification authority and release process. Distinguish personal uploads from provider-issued results. An upload never establishes clinical provenance.
2. Match the customer, appointment and report revision. Quarantine uncertain matches. Keep a pending status separate from report contents.
3. Require an authorised release decision and record its provenance. Provide online access only to the verified owner after fresh authentication. Recheck each version and file request. Neither an administrator nor a trainer gains clinical access through their work.
4. On an incorrect release, withdraw the affected version and links, start incident review, verify corrections and audit any reissue. Keep unapproved report workflows disabled.

## Acceptance checks

Use fictional accounts and records when verifying these scenarios. Include the [threat model and release checks](docs/threat-model.md) in the evidence for each affected release.

| Scenario | Expected result |
| --- | --- |
| A new customer registers without an invitation or membership | After verification they can browse services and plans. They cannot enter the gym or use member-only benefits on the strength of registration alone. |
| An existing member signs in through a new provider with a matching email | The service requests proof of account control before linking. A later sign-in through the linked method returns the original account and history. |
| A customer tries to remove their only sign-in method | The service requires a working replacement first. |
| A trainer signs in through Google without completing the required MFA | Privileged functions remain unavailable. |
| A member logs a workout, then opens a blood report with stale authentication | Logging proceeds without an extra prompt. The report remains protected until fresh authentication succeeds. |
| Staff can book a blood appointment, or an administrator can manage the account | Neither can fetch the report or its download link using those permissions. The denied request is audited without result values. |
| A trainer loses an assignment or a member withdraws sharing | The trainer’s next request for that member’s progress is denied even with an existing token. |
| A reset link or recovery code is used twice | The second attempt fails. A password reset alone cannot bypass MFA. |
| A refresh token is replayed after rotation | The affected token family is revoked and further refresh requires sign-in. |
| A member signs out a lost device, then signs out everywhere | The first action targets only that session. The second covers all gym sessions. Reconnecting clients cannot sync under revoked credentials. |
| A staff session is idle for 15 minutes or reaches eight hours despite activity | The server requires a new sign-in. Background traffic cannot keep the session alive. |

## Open decisions

- Approve the exact membership proof, exceptional recovery evidence, authorised reviewers and independent administrator recovery contacts.
- Define how blood work results are supplied, verified, corrected and released while preserving report access restrictions.
- Approve the staff grant catalogue, review interval, override and refund limits, maximum age of fresh proof, and invitation, reset, claim and QR lifetimes.
- Verify the separate PostgreSQL [identity](database/schemas/identity.md) and [web session stores](architecture-decisions/0016-browser-sessions.md), signing-key management and shared-origin isolation. Confirm Production deployment and Duende licensing separately.
- Confirm operational escalation contacts, retention periods, age and guardian policy, incident response thresholds and report release authority before the affected features go live.

## Design references

- [Duende integration with ASP.NET Core Identity](https://docs.duendesoftware.com/identityserver/identity/aspnet-identity/) and [external providers](https://docs.duendesoftware.com/identityserver/ui/login/external/)
- [OAuth for native apps](https://www.rfc-editor.org/rfc/rfc8252.html) and [OAuth security best practices](https://www.rfc-editor.org/rfc/rfc9700.html)
- [NIST authentication guidance](https://pages.nist.gov/800-63-4/sp800-63b.html) and [federated account linking](https://pages.nist.gov/800-63-4/sp800-63c.html)
- OWASP guidance on [MFA](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html), [password recovery](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) and [authorisation](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [OWASP file upload guidance](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) and [MFA recovery guidance](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html)
- [ICO guidance on impact assessments](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/) and [special category data](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/what-is-special-category-data/)
