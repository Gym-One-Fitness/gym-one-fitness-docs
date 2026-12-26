# Foundation Test environment

[Docs #7](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/7) · v0.1 · [Hosting decision](../architecture-decisions/0018-test-environment.md) · [Recovery decision](../architecture-decisions/0019-test-recovery.md) · [SEC-006, SEC-012, SEC-014](../authentication-and-security.md#data-protection-and-operations)

**Plan agreed 25 December 2026. Live checks unverified.** Development runs locally. Test is the shared environment for fictional accounts, internal builds and recovery exercises. Earlier tickets call it staging. Production is the only other permanent hosted environment. Keep the existing website, DNS, billing, equipment and live data untouched. This plan authorises no deployment or purchase.

## Before provisioning

The **Gym One Fitness project owner** is the sole accountable operator for every row below: workspace and billing, tester access, DNS, certificates, secrets, GitHub approvals, EAS signing, alerts, recovery, reopening and clean-up. Record the verified operator account and escalation route privately. Require MFA, protected recovery codes and a tested account recovery route independent of the deployment. Stop if ownership or recovery cannot be verified. See [incident response](security-operations.md).

The owner must record these checks in [API #11](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/11) before committing spend:

1. Confirm a **separate Railway Hobby workspace** with independent billing and no other application. [Workspace documentation](https://docs.railway.com/projects/workspaces) and [support guidance](https://station.railway.com/questions/create-new-workspace-with-pro-plan-bad22b6e) differ on additional Hobby workspaces. Verify the actual offer, plan eligibility, service and volume limits, scoped deployment permissions and price. If unavailable, return for a decision. Never apply this cap to a shared workspace or accept a paid upgrade by default.
2. Select [Amsterdam, EU West Metal](https://docs.railway.com/deployments/regions) for each service and attached volume. Request Amsterdam for encrypted backups and temporary restores. Confirm actual snapshot location, encryption, key custody, retention, edge traffic, logs, support access and GitHub/EAS processing separately. Record provider evidence and obtain owner approval for any other location. Unknown locations or inadequate protection block the affected work.
3. Verify [Duende non-production use](../architecture-decisions/0004-shared-identity.md), protected signing material, administrative recovery and the ability to restrict outbound traffic. No live requests or real customer records. Keep provider accounts, keys, storage and registrations separate from Development and Production.

Before opening public access, API #11 must demonstrate proxy and rate-limit behaviour, durable Data Protection keys, scoped grants and egress restrictions. Local Compose uses Development credentials and HTTP discovery. Web #4 must implement the session store; Mobile #5 must replace the local preview with the authenticated client. Neither the existing configuration validators nor a successful local build demonstrate these controls.

### Monthly cost and stop conditions

Illustration in USD before tax, using [Railway rates](https://railway.com/pricing) on 25 December 2026. One replica per service, light testing. These are average consumption assumptions to check against the first week's usage, not measured sizes or memory limits.

| Item | Illustrative monthly calculation | USD |
| --- | --- | ---: |
| Memory | Next.js 0.20 + API 0.15 + identity 0.20 + worker 0.10 + PostgreSQL 0.20 = 0.85 GB at $10/GB | 8.50 |
| CPU | 0.04 vCPU across services at $20/vCPU | 0.80 |
| Volume and manual snapshots | 2 GB plus 1 GB incremental storage at $0.15/GB | 0.45 |
| Outbound transfer | 5 GB at $0.05/GB | 0.25 |
| **Monthly example** | **Hobby's $5 minimum includes $5 usage. Pay the greater of $5 and metered usage.** | **10.00** |

An extra 0.5 GB average memory alone adds $5. No Vercel, separate Redis, paid scheduler or Duende licence charge assumed for Test. Price temporary restore compute and storage before each drill. Confirm tax, exchange rates, logs, key storage, build minutes, signing and distribution fees separately. Obtain approval for extras.

Set a **$10 monthly target and compute alert** and **$15 hard compute limit** in the dedicated workspace. [Railway cost controls](https://docs.railway.com/pricing/cost-control) can stop every workload there. The limit does not cap the entire invoice. At the alert, the owner checks per-service forecasts, stops optional workloads and removes spent recovery resources. At shutdown keep clients closed, check for automatic restarts and revalidate isolation, pending jobs and readiness before reopening. Never raise the limit automatically.

## Service and access map

Use [Railway-generated HTTPS domains](https://docs.railway.com/networking/domains/working-with-domains). The addresses below are examples. API #11 must capture the assigned origins, TLS expiry and renewal evidence, external issuer and discovery endpoints before registering clients. Verify trusted proxy handling preserves HTTPS and rejects forged host information.

| Service | Who reaches it | Permitted data and operations |
| --- | --- | --- |
| `https://gymone-web-test.up.railway.app` | Browser → Next.js | Public sign-in, authenticated portal routes. Web server calls allowlisted API operations with the user's token and owns `gym_one_sessions` runtime access only. |
| `https://gymone-auth-test.up.railway.app` | System browser, web server, mobile and API discovery → Duende | Public login and protocol endpoints. Only authorised fictional accounts may sign in. Identity runtime uses `gym_one_identity` for accounts and grants. |
| `https://gymone-api-test.up.railway.app` | Mobile and web server → ASP.NET Core | Validate access tokens and permissions on every protected request. Business runtime uses `gym_one_fitness`. No direct browser database access. |
| .NET worker | Private health probe only | Dedicated role limited to required business outbox and deduplication operations. Deny user records, identity and sessions. No live destinations. |
| PostgreSQL | [Private network](https://docs.railway.com/networking/private-networking) only, no public TCP proxy | One instance, three databases. Revoke broad connection rights. Separate runtime roles, schema owners and migration histories. Grant each job only its target. No runtime schema changes. |

Public HTTPS means anyone can attempt login. Apply rate limits and lockout protection, disable self-registration, return generic denials and minimise public health information. Keep administration private. Do not rely on knowing the URL, a VPN or fixed IP addresses. Restrict egress to required destinations and exclude real provider credentials. Payments, scanners, imports, email, push and external sends stay disconnected even during recovery.

### Exact client registrations to confirm

| Client | Sign-in callback | After sign-out |
| --- | --- | --- |
| Confidential Next.js | `https://gymone-web-test.up.railway.app/oidc/callback` | `https://gymone-web-test.up.railway.app/signed-out` |
| Public Expo Test build | `gymonefitness-test://oidc/callback` | `gymonefitness-test://oidc/signed-out` |

Web #4 and Mobile #5 must confirm these candidates against the actual routes and native build configuration. Register exact values only after checking both platforms, including coexistence with Development. Give Test its own app identifiers and client IDs. No wildcards, arbitrary return URLs or local fallbacks. Use authorisation code with PKCE, issuer, state and nonce validation (AUTH-002, AUTH-020). Test rejection of a modified callback and a replay. An issuer change also changes the `(issuer, subject)` mapping; rebuild disposable fixtures deliberately.

## Configuration inventory

The project owner manages all entries. Only the named service or trusted job receives each secret. Public means safe for client configuration; protect modification rights. Keep credentials out of Git, prompts, build arguments, previews, logs, evidence, browser data and mobile bundles. Use local protected storage for separate developer secrets. Confirm actual bindings on every candidate.

Reference implementations: [API hosts](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/973f4f52f55e6cae2874746b2acb71b35e3a08b9/src/Hosts), [web validation](https://github.com/Gym-One-Fitness/gym-one-fitness-web/blob/0b9774175c71e65b94337e676b31e9b11a4a6e17/src/config/env.ts), [mobile configuration](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/blob/5281f2c534a7b04214e89670d9c496576d85ec81/app.config.ts). Proposed names need implementation and proof in the owning ticket. A configured variable alone supplies no enforcement.

| Setting or asset | Classification, management and consumer | Change or withdraw |
| --- | --- | --- |
| Docs `GITHUB_TOKEN` | Temporary secret, GitHub Actions checkout with contents read only. No deployment settings. | Expires with job; cancel run and remove access if compromised. |
| `DOTNET_ENVIRONMENT`, `ASPNETCORE_ENVIRONMENT` | Public host settings in Railway. Use consistent `Test` for .NET hosts, never local Development defaults. | Redeploy and verify secure cookies, HTTPS and seed guards. |
| `Auth__Issuer`, `Auth__ApiAudience`, `Auth__ApiScope`; optional `Auth__MetadataAddress` | Public Railway configuration for identity and API; metadata override for API alone. Exact external HTTPS issuer, `gym.api` scope and audience. Default to HTTPS discovery; the local Compose HTTP override is invalid here. | Coordinate issuer, registrations and clients; retire old trust and check wrong-issuer refusal. |
| `Auth__Mobile__ClientId`, `Auth__Mobile__RedirectUris__0`, `Auth__Mobile__PostLogoutRedirectUris__0`, `Auth__Web__ClientId`, `Auth__Web__RedirectUris__0`, `Auth__Web__PostLogoutRedirectUris__0` | Public registrations in Railway identity settings. | Update with corresponding clients; remove obsolete entries, disable retired clients and revoke grants. |
| `Auth__WebClientSecret` or `Auth__WebClientSecretFile`; `OIDC_CLIENT_SECRET` | Secret shared only by identity and Next.js through protected service variables or protected identity file. File path is an internal reference. | Coordinate replacement, verify new login, invalidate affected sessions and reject old credentials. |
| `Auth__SigningCertificatePath`, `Auth__SigningCertificatePassword` (optional), signing key and Data Protection key ring | Internal path, secret password and keys. Identity only. API #11 must provide protected file delivery and persistent protected key storage outside ephemeral filesystems. | Track expiry. Publish new verification keys before rollover; verify overlap or schedule a closed restart with reauthentication. Remove compromised trust immediately and revoke affected grants. Retain required decryption keys under restricted custody. |
| HTTPS certificates for web, identity and API | Public certificates, private keys held by Railway. Owner monitors expiry and managed renewal. | Verify renewal on each domain; close affected ingress and escalate failed renewal or compromise to provider. |
| `ConnectionStrings__Business`, `ConnectionStrings__Identity`, `ConnectionStrings__Worker`, proposed `SESSION_DATABASE_URL` | Secret service-specific Railway variables for API, identity, worker and Next.js respectively. No shared administrator URL. | Replace one role at a time, restart and verify permitted and forbidden reads; revoke prior login and terminate old connections. |
| Migration and seed access; `Seed__Enabled`, `Seed__Password` | Temporary secret connection per database using the target host's setting in a protected job. Identity seed flag public, off by default. Secret fictional password provided only to isolated seed runtime and authorised testers via secure channel. | Remove seed inputs after use, expire migration grants on success or failure. Reset password and revoke sessions when testers change. |
| `API_ORIGIN`, `OIDC_ISSUER`, `OIDC_CLIENT_ID`, `OIDC_REDIRECT_URI`, `OIDC_POST_LOGOUT_REDIRECT_URI` | Public values managed in Railway for Next.js server. | Redeploy with matching registrations; test redirects and withdraw retired origins. |
| `SESSION_KEY` | Secret Railway variable for Next.js only, outside the database. Web #4 owns session encryption and expiry. | Rotate and invalidate old sessions, require new login; verify previous cookies fail. |
| Proposed `EXPO_PUBLIC_API_ORIGIN`, `EXPO_PUBLIC_OIDC_ISSUER`, `EXPO_PUBLIC_OIDC_CLIENT_ID`, `EXPO_PUBLIC_REDIRECT_URI`, `EXPO_PUBLIC_POST_LOGOUT_REDIRECT_URI`; `scheme`, `ios.bundleIdentifier`, `android.package` | Public Test build settings in EAS and `app.config.ts`. Mobile is a public client. | Rebuild, verify both installed platforms, revoke retired registrations. Remove device credentials from SecureStore on confirmed sign-out. |
| Proposed `RAILWAY_TOKEN` per deploy job, `EXPO_TOKEN` for internal builds | Secret, separate protected GitHub Test environments per repository. Restrict to that trusted deployment or EAS job. Verify effective scope; block if unrelated services or Production are accessible. | Cancel jobs, revoke provider tokens and environment access; replace and test denial with retired credentials. |
| iOS distribution certificate, provisioning profile and Android signing key | Protected EAS credentials, internal signing job only. Owner controls developer accounts and independent recovery. | Revoke affected profiles and certificates, follow platform key recovery, rebuild and withdraw affected builds. |
| Snapshot access and encryption keys | Owner-only Railway backup and restore controls. Confirm provider key management, access records and recovery path before use. | Revoke operator sessions on exposure, follow provider key rotation and verify retained snapshots remain recoverable. |

Record expiry, renewal dates and access reviews privately before first use, each release and on departure. Immediately suspend suspected credentials, check access records and verify rejection before resuming. Missing access boundaries, recovery material or renewal ownership block deployment.

### Web session failure

Follow [ADR-0016](../architecture-decisions/0016-browser-sessions.md). Keep encrypted tokens server-side; send only an opaque host-only Secure, HttpOnly cookie with explicit SameSite policy. Rotate the ID on login and privilege changes. Serialise refresh across instances, enforce expiry and revocation, purge expired sessions and disable shared caching. Check origin and CSRF proof for writes.

If the store is unreachable or the session cannot be verified, clear local private state, deny protected navigation and make no authenticated API call. Show a retry or sign-in route. Never fall back to a cached identity. If logout cannot revoke a session, clear the cookie, flag incomplete revocation and keep affected access closed until server-side invalidation is confirmed.

## Deploy or stop

These are requirements for delivery jobs. Verify effective permissions and actual checks before issuing credentials. Use the [release-candidate workflow](release-candidate-verification.md) to bundle a large feature or a release into one reviewed `dev` → `test` promotion per repository. Individual tickets do not each require a Test deployment; this runbook applies to the selected release candidate.

1. **Select the candidate.** For each repository independently, require an approved promotion to `test`. Verify the exact commit, successful required jobs and artefact provenance. Record repository, commit, run URL, image digest or EAS build ID per platform, [contract pin](../contracts/README.md#foundation-account-read), migrations and previous working artefacts. Test needs no [Production manifest](release-manifests.md). Stop on a missing check, unexpected ref or changed digest.
2. **Separate build and deployment.** Run branch and PR checks with read-only checkout and disposable data. Disable provider auto-deploys and privileged previews. Permit only reviewed GitHub Actions jobs on protected `test` with owner approval to deploy the verified images or request signed internal builds. API #11 owns the three .NET images and data jobs, Web #5 the Next.js image and Mobile #6 the EAS builds. Never run untrusted checkout code with those credentials. Keep Production permissions absent. If branch or environment controls cannot enforce this, block deployment.
3. **Prepare data.** Confirm workspace, Test environment, database names, isolation and provider disconnection. Keep ingress closed and workers stopped. Owner explicitly requests a manual snapshot if existing state needs preserving; verify completion first. Apply reviewed migrations with temporary roles. Seed identity and the matching business user twice with the exact issuer; require one fictional Customer and one stable mapping. Remove seed access before opening ingress.
4. **Start and check.** Deploy identity and API, check `/health/live`, `/health/ready`, TLS, discovery and the account outcomes below. Start the private worker only for approved fictional processing. API #10's probe is test-only; API #11 must supply a safe disposable verification method. Check web and internal mobile builds against the same account. Keep failed clients closed.
5. **Contain failure.** Freeze promotion, close affected ingress, stop workers and scheduled jobs, deny outbound connections and revoke affected grants. Preserve pending jobs and redacted evidence. Escalate immediately to the owner via the private incident route. Inspect schema compatibility, environment variables and revoked credentials before reverting. Redeploy only a verified compatible digest with current safe configuration. Withdraw failed internal builds and identify the compatible predecessor. Otherwise stay stopped. Never downgrade the source database to force a rollback.
6. **Reopen.** Repeat readiness, denial, session and pending-work checks. Confirm no live destinations and no duplicate effects. Record owner approval and restart only one intended processor per workload. Follow [incident response](security-operations.md) if any boundary was crossed.

## Restore and reset

1. **Request only.** Owner selects the Test PostgreSQL volume in Railway → Backups. Check schedules and continuous backups are off. Check [manual snapshot limits](https://docs.railway.com/volumes/backups) and remaining budget. Record purpose, clean-up date, source revision, migrations, control counts, pending jobs, backup ID, completion time and recovery point. A failed or incomplete backup cannot support a restore claim.
2. **Restore exercise.** Select **Restore into new service**. Never restore in place or wipe the source. Railway stages a copy inside the same project and environment, with copied variables and database credentials. Keep it disconnected from clients and workers, with no public endpoint or proxy. Review all references before starting. Require enforceable isolation from source writers and unrelated workloads. If isolation cannot be guaranteed, stop and seek owner approval for an encrypted export to a separate disposable environment.
3. **Verify the copy.** With only the recovery operator connected, replace copied credentials on the target alone. Reapply deletions and revocations since the recovery point, invalidate sessions and grants, check both identity and business histories, mapping, access denial and pending work. Compare source and target controls. Restore no external sends. Record elapsed time, lost work and discrepancies. Never redirect source traffic for a rehearsal.
4. **Clean reset.** For disposable data, build a fresh target with new credentials, migrations and fictional fixtures. Repeat the checks before any approved Test switch. A reset cannot prove recovery. After recording results, remove only temporary targets and unneeded snapshots, revoke temporary access and confirm the original service and volume remained intact.

## Evidence required for Foundation

**All scenarios below are unverified.** Use disposable Test fixtures. Record expected and actual outcomes, UTC time, revision, run or build ID, redacted trace references, pass/fail/blocked status and owner action. Keep raw evidence and contact details restricted. Publish only sanitised results and links.

| Owner and exercise | Repeatable check and evidence |
| --- | --- |
| [API #11](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/11), [Web #5](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/5), [Mobile #6](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/6) — untrusted build | Run a disposable PR with a deliberately failing check and a harmless marker restricted to a protected job. Check marker presence as a boolean only. Verify absence of deploy, signing and release credentials, refused environment access and unchanged deployment and distribution IDs. Check provider activity independently. Repeat on the approved revision with owner approval. |
| API #11 — account and access | Request `GET /api/v1/account` with no token, a valid active Customer and a suspended mapping. Expect 401, 200 with only the stable account ID and 403 respectively, all `no-store`. Restore access and repeat. Check login throttling, worker denial of identity/user reads, revoked credential rejection and absence of tokens or passwords in responses and logs. |
| API #11 — stop and alert | Run a harmless fictional event against a disposable sink, induce exhaustion, then stop the worker and block egress. Queue another fixture. Confirm no delivery or provider calls. Trace the redacted error and counter to owner acknowledgement, with times and containment decision. Reconcile pending work before resuming. |
| API #11, Web #5, Mobile #6 — failed release | Fail readiness on a disposable candidate. Record that promotion stops. Rehearse returning to compatible verified artefacts, then simulate an incompatible schema and verify a safe stop. Record before/after IDs, client availability, access results and unchanged source controls. |
| [Web #4](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/4) and Web #5 — browser | Test exact callbacks, invalid state, CSRF, sign-out, account switch and Back. Interrupt session access during a private request and logout. Verify no stale page, token exposure or authenticated call. Restore the store, revoke the old session and verify denial. Attach Playwright results. |
| [Mobile #5](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/5) and Mobile #6 — devices | Record internal iOS and Android build IDs and actual callback handling. Exercise cancellation, invalid nonce, retry and sign-out. Verify no late account response appears after switching. Compare both account IDs with web and retain sanitised device results. |
| [API #12](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/12) — recovery | Follow [restore and reset](#restore-and-reset) with a post-snapshot revocation. Record measured loss, elapsed time, continued denial, source preservation and clean-up against the [recovery guide](../database/backup-and-recovery.md). |

[Docs #9](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/9) keeps Foundation exit on hold until these live results and the [milestone evidence](delivery-plan.md#internal-milestones) are complete. Docs #7 verifies the plan through walkthroughs and docs CI only.
