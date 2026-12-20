# Internal staging plan

[Docs #7](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/7) · v0.1 · [SEC-006](../authentication-and-security.md#data-protection-and-operations) · [ADR-0015](../architecture-decisions/0015-engineering-standards.md)

**Decision pending.** The gym owner needs to approve the provider, permitted data locations and spending limit. The release owner needs to confirm DNS control, operator access, Duende licensing, identity storage and the test devices. Named owners remain unassigned. There is no approved staging endpoint, budget or deployment in this plan. Keep the existing site, gym operations and billing unchanged.

For a cost comparison, the [proposed pilot model](../architecture-decisions/0009-cloud-hosting.md#pilot-cost-model) estimates £65.08 per month for three web workloads and PostgreSQL in one environment. A staging quote still needs to include the worker, private network access, secrets, backup and isolated restore capacity, logs, transfers, licensing, mobile builds and tax. Record the full monthly estimate, spending alert threshold and clean-up owner before provisioning.

## Proposed boundaries

These addresses are examples only. Replace them with controlled staging addresses and verify exact callbacks on real test builds before registering clients. Use separate registrations and keys for local development. Reject mismatched redirects.

| Component | Staging proposal |
| --- | --- |
| Next.js | Restrict `https://web.staging.example` to internal testers. Serve the four [portal paths](../architecture-decisions/0002-domains-and-portals.md) without touching public routing. Propose `https://web.staging.example/oidc/callback` and `https://web.staging.example/signed-out` for the web client. Verify the [server session requirements](../architecture-decisions/0016-browser-sessions.md) in [web #4](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/4). |
| Expo | Use a separate public client with the system browser and authorisation code with PKCE. Propose `gymonefitness-staging://oidc/callback` and `gymonefitness-staging://oidc/signed-out`. Verify the staging scheme on both platforms, including when another build is installed. |
| Identity and API | Use `https://auth.staging.example` as the issuer and `https://api.staging.example` as the API origin. Restrict HTTPS ingress to the test network, including phones and system browsers. Check certificates, issuer, audience and the [account contract](../contracts/README.md#foundation-account-read). |
| Data | Propose a private staging PostgreSQL server with separate business and identity databases, credentials and migration histories. Confirm [identity mappings](../database/architecture.md#decisions-before-the-first-migration) before provisioning. Restrict network access to the relevant services and temporary migration or restore jobs. Keep encrypted backups and keys separate from development and production. |
| Worker | Run a private process with access only to its business tables and fictional outbox work. No public listener. Deny egress to live providers for every staging service. Leave payments, entry, imports, email and push delivery disconnected. |

## Proposed configuration inventory

Names below describe the intended settings. Confirm them against each host before deployment. Public settings can appear in builds. Keep secret values in a managed staging store and use workload identities where available. Never put secrets in this repository, client bundles, test evidence or workflow logs.

| Repository and settings | Responsible role and permitted access | Change or revoke |
| --- | --- | --- |
| Docs · none | Maintainer. CI needs read access to the checkout only. | Remove workflow access when retiring the check. |
| API · `Auth__Issuer`, `Auth__Audience`, `Clients__Mobile__Id`, `Clients__Web__Id`, each client's `RedirectUri` and `PostLogoutRedirectUri` | Identity operator. Public metadata for identity, API and the matching client. | Update exact registrations together. Disable obsolete clients and remove old redirects. |
| API · `ConnectionStrings__Business`, `ConnectionStrings__Identity`, `ConnectionStrings__Worker` | Database operator. Separate runtime credentials for API, identity and worker respectively. No schema changes. | Issue replacement access per host, restart and test, then revoke the previous role and terminate old sessions. |
| API · `ConnectionStrings__Migration`, `Seed__Password` | Database operator grants a temporary migration job access to the target schema. Identity operator supplies the fictional credential only to the identity seed job and authorised testers. | Expire the migration grant after each run. Reset the fictional password and revoke sessions when testers change. |
| API · `SigningKeyId`, `DataProtectionKeyStore`, `BackupKeyId` | Identity operator restricts signing and data protection keys to identity. Recovery operator restricts backup keys to backup and restore jobs. Settings reference protected keys. | Rotate with verification overlap. Retain decryption for required backups. Revoke compromised access and invalidate affected sessions. |
| API · `Worker__Enabled`, `Integrations__Enabled` | Release operator. Default both off. Enable only the fictional worker after verification. | Stop the worker and revoke runtime access if a job escapes isolation. |
| Web · `API_ORIGIN`, `OIDC_ISSUER`, `OIDC_CLIENT_ID`, `OIDC_REDIRECT_URI`, `OIDC_POST_LOGOUT_REDIRECT_URI`, `OIDC_CLIENT_SECRET`, `SESSION_KEY` | Web operator. Keep client secret and session key restricted to the web server. Confirm the session store and its isolated credentials. | Coordinate rotation with identity, invalidate sessions and remove old credentials. |
| Mobile · `EXPO_PUBLIC_API_ORIGIN`, `EXPO_PUBLIC_OIDC_ISSUER`, `EXPO_PUBLIC_OIDC_CLIENT_ID`, `EXPO_PUBLIC_REDIRECT_URI`, `EXPO_PUBLIC_POST_LOGOUT_REDIRECT_URI` | Mobile maintainer. Public settings only. | Rebuild for changed addresses and revoke retired client registrations. |
| Mobile · `EXPO_TOKEN` and platform signing credentials | Mobile release operator. Restrict token use to protected internal builds and signing to the build service. | Revoke the token and replace signing credentials on compromise or loss of access. |
| API, web and mobile · `STAGING_DEPLOY_ROLE` where needed | Release operator. Bind each role to its own trusted repository, workflow and staging environment. | Expire job access automatically. Remove the trust binding to stop deployment. |

Review access at each release and on departure. Set rotation dates with the assigned operators. On suspected exposure, suspend access immediately, replace affected credentials and check audit records before resuming.

## Deploy, stop and reset

1. Run checks on development changes and pull requests without deployment access. After approved promotion to `test`, let protected GitHub Actions jobs deploy only the verified artefacts for that revision. Record commit, workflow run, image digest or build ID, contract pin and previous working release. Promotion to staging does not require a release manifest; production promotion requires a reviewed, pinned repository-local manifest under [release manifests](release-manifests.md). Never pass staging secrets to untrusted code.
2. Check the target environment and database names, backup availability and outbound restrictions. Keep jobs paused. Apply reviewed migrations with temporary access, then seed the fictional account twice and verify a single mapping. Deploy API and identity, check readiness, then enable the fictional worker and test one harmless event. Verify web and mobile against the same account, including refusal and sign-out.
3. On failure, stop deployment, pause the worker and block outbound traffic. Disable affected registrations and revoke access where needed. Roll back to the previous verified artefacts only if compatible with the current schema. Keep access closed if compatibility or isolation is uncertain.
4. For recovery, follow the [isolated restore procedure](../database/backup-and-recovery.md) under [API #12](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/12). Keep the source intact. For a clean reset, build a fresh disposable target with new credentials and only reviewed migrations and fictional fixtures. Verify denied access, control counts and pending jobs before switching test traffic. Retire temporary resources and revoke grants after recording sanitised results.
5. Keep [the exit decision](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/9) on hold until all [milestone checks](delivery-plan.md#internal-milestones) have evidence.
