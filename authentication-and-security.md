# Gym One Fitness — Authentication and security

**Adopted 13 December 2026** · Applies to iOS, Android, the web app and the shared API.

Members can use the same account across devices. Routine workouts and bookings should be quick. Access to sensitive records and changes to account security require additional checks. This document defines the requirements for implementation and testing. It expands [REQ-001, REQ-002 and the app-wide controls](requirements.md) without renumbering the feature catalogue.

[Sign-in](#sign-in-and-registration) · [Recovery](#passwords-mfa-and-recovery) · [Sessions](#sessions-and-devices) · [Permissions](#permission-matrix) · [Data protection](#data-protection-and-operations) · [Acceptance checks](#acceptance-checks) · [Open decisions](#open-decisions)

## Architecture

```mermaid
flowchart TD
    M[Mobile app] -->|OIDC code flow with PKCE| D[Duende IdentityServer]
    W[Web app] -->|OIDC| D
    D <-->|External sign-in| E[Google and Apple]
    D --> I[ASP.NET Core Identity]
    I --> U[(Accounts, linked sign-ins and roles)]
    M -->|OAuth access token| A[ASP.NET Core API]
    W -->|OAuth access token via web client or backend| A
    A --> P[Policy and record access checks]
    P --> S[Application services]
    S --> R[(Gym records)]
    S --> F[Protected file storage]
    A --> L[Audit log]
    D --> L
```

The diagram shows responsibilities. The API and identity service can share a deployment. The [technology plan](technology-planning.md) tracks hosting, licensing and web session decisions.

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
- Delete an account, change privileges or modify sensitive payment details.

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
| Manage staff accounts | — | — | — | Yes |
| Assign privileged roles | — | — | — | Yes |
| View financial reports | — | — | Limited | Yes |
| View audit history | — | — | — | Yes |
| Read released blood work results | Own | — | — | — |

“Yes” applies within the user’s authorised scope. “Limited” requires an explicit grant for the action. “—” grants no access through that role. Personal rights belong to the record owner. For example, a trainer cannot read a client’s blood report through a training assignment.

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

## Acceptance checks

Use fictional accounts and records when verifying these scenarios.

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

- Define how customers prove ownership of an existing membership when linking it.
- Define how blood work results are supplied, verified, corrected and released while preserving report access restrictions.
- Specify limited staff permissions, multi-role behaviour, manual recovery verification, the maximum age of fresh authentication and the precise timeout for reset links.
- Select the web session architecture, database, deployment layout and signing-key management. Confirm Duende production licensing separately.

## Design references

- [Duende integration with ASP.NET Core Identity](https://docs.duendesoftware.com/identityserver/identity/aspnet-identity/) and [external providers](https://docs.duendesoftware.com/identityserver/ui/login/external/)
- [OAuth for native apps](https://www.rfc-editor.org/rfc/rfc8252.html) and [OAuth security best practices](https://www.rfc-editor.org/rfc/rfc9700.html)
- [NIST authentication guidance](https://pages.nist.gov/800-63-4/sp800-63b.html) and [federated account linking](https://pages.nist.gov/800-63-4/sp800-63c.html)
- OWASP guidance on [MFA](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html), [password recovery](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) and [authorisation](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
