# Foundation engineering handoff

[Foundation epic](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/1) · [Milestones](delivery-plan.md#internal-milestones) · [Engineering workflow](engineering-quality.md)

**26 December 2026 · Internal builds only.** A contributor can test the account contract, the API and both user interfaces locally. The remaining demonstration requires the same fictional account on iOS, Android and web in [Foundation Test](staging.md). Older tickets call this environment staging. Keep the decision open until the [exit evidence](#exit-evidence) is available.

## Local setup and checks

Use the [repository map](../README.md#project-repositories) to select the right checkout. Each has its own Git history and dependencies. Run `git status --short --branch` and `git rev-parse HEAD` in the repository you are checking. If the expected code is missing, check the branch before installing anything. Use a separate worktree for a clean build when an existing checkout contains local edits.

For a new workspace, run the relevant commands below in an empty parent directory. You can run each application suite independently. Keep the folder names shown here for the mobile contract example and the workspace audit.

```sh
git clone --branch main https://github.com/Gym-One-Fitness/gym-one-fitness-docs.git
git clone --branch dev https://github.com/Gym-One-Fitness/gym-one-fitness-api.git
git clone --branch dev https://github.com/Gym-One-Fitness/gym-one-fitness-mobile.git
git clone --branch dev https://github.com/Gym-One-Fitness/gym-one-fitness-web.git
git clone --branch main https://github.com/Gym-One-Fitness/.github.git .github
```

Run each row from the corresponding repository root. Use Node 22.21.0 and npm 10 or later for a common JavaScript toolchain across these checkouts.

| Task | Prerequisites and commands, in order | What to expect |
| --- | --- | --- |
| Check the contract and guides | In docs, use Node 22.19+ within 22.x. Run `npm ci --ignore-scripts`, then `npm test`. | The contract and examples validate, including rejection of invalid payloads. No running API is needed. |
| Check the backend | Install the [pinned SDK](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/global.json) and start Docker. Run `dotnet restore`, `dotnet format --verify-no-changes --no-restore`, `dotnet build --no-restore`, then `dotnet test --no-build`. | Unit, architecture, functional and PostgreSQL integration suites. Testcontainers creates disposable databases. Inspect the [integration fixtures](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/dev/tests/Integration/GymOneFitness.IntegrationTests) for the two seeds and controlled tokens. |
| Check the container stack | With Docker Compose, OpenSSL, curl and a POSIX shell, run `./deploy/local/smoke.sh` in API. | The [script](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/deploy/local/smoke.sh) checks health, role isolation and persistence across recreation, then removes its own fixtures. Readiness alone only proves a database query worked. |
| Exercise the mobile preview | Run `npm ci`, `npm run check`, then `npm test -- --preset jest-expo/android`. Check Expo compatibility separately with `npx expo install --check`. Follow the [native build guide](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/blob/dev/README.md#launch-locally). | Cancel a pending sign-in, retry a fictional failure and switch accounts after saving an example. Use the [native storage checks](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/blob/dev/src/database/README.md#repeat-the-native-checks) for SQLCipher, restart and key loss. Jest uses simulated native services. |
| Exercise the web preview | Run `npm ci`. In a fresh checkout copy `.env.example` to `.env.local` without overwriting local settings. Run `npm run check`, `npm run build`, `npx playwright install chromium`, then `npm run test:e2e`. For a manual walkthrough, run `npm run dev` and open <http://localhost:3000>. | Use the skip link, open `/account` from the directory, submit an invalid address, correct it and retry the separate failure example. [Browser tests](https://github.com/Gym-One-Fitness/gym-one-fitness-web/blob/dev/tests/e2e/portal-smoke.spec.ts) check focus and narrow layouts. Every portal is a local preview. |

For the application repositories, also run `node --test .github/scripts/check-pr.test.mjs` to check the pull request evidence tooling. See [hosted checks](engineering-quality.md#github-actions-and-architecture-tests) for what runs remotely.

### Reproduce an account read or refusal

After the API build, leave Docker running and run this command from the API root. The tests create their own database. They need no browser login, personal token or running Compose project.

```sh
dotnet test --no-build tests/Integration/GymOneFitness.IntegrationTests --filter 'FullyQualifiedName~Account'
```

| Test class | What to look for |
| --- | --- |
| `AccountReadSuccessTests` | Both client identities resolve to the same fictional business ID. Supplying a different account in the request cannot change it. |
| `AccountReadAuthenticationTests` | Missing, expired or incorrectly scoped credentials give `401` before the business store is queried. |
| `AccountReadDenialTests` | A missing role, missing mapping or suspended user gives the same `403`. No account details are disclosed. |
| `AccountContractConformanceTests` | The emitted schema, response bodies, media types and headers match the [approved snapshot](../contracts/README.md#foundation-account-read). |

The [test host](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/tests/Integration/GymOneFitness.IntegrationTests/AccountApiTestSupport.cs) controls signing keys, discovery metadata and time. The full suite exercises [Duende sign-in and revocation](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/tests/Integration/GymOneFitness.IntegrationTests/IdentityAuthorityTests.cs) separately. Use the [exit checks](#exit-evidence) to verify the complete journey through installed clients.

## Where to look when a check fails

| Observation | Inspect first | Boundary |
| --- | --- | --- |
| Expo reports outdated dependencies | [Mobile #62](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/62) records eight mismatches on a clean install at `5281f2c` on 25 December. | Keep the lockfile intact for comparison. Record the diagnostic separately from Jest and review any version changes with native builds. |
| A client shows an ID even with the API stopped | Mobile [routes](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/tree/dev/src/app), [preview screens](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/tree/dev/src/features/foundation) and [storage](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/tree/dev/src/database). | The example is local. Test cancellation, restart and account separation here. Test the protected read separately. |
| Portal links work but no sign-in happens | Web [routes](https://github.com/Gym-One-Fitness/gym-one-fitness-web/tree/dev/src/app), [components](https://github.com/Gym-One-Fitness/gym-one-fitness-web/tree/dev/src/components) and [configuration checks](https://github.com/Gym-One-Fitness/gym-one-fitness-web/blob/dev/src/config/env.ts). | Environment validation checks the shape of settings. A working browser session needs the [server-side flow](../architecture-decisions/0016-browser-sessions.md). |
| A healthy host cannot serve an account | API [hosts](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/dev/src/Hosts), [Users module](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/dev/src/Modules/GymOneFitness.Users) and [database histories](../database/migrations.md#foundation-baseline). | Check the store and migration first. Use the [response table](../contracts/README.md#foundation-account-read) to distinguish authentication failure from an access refusal. Preserve the original mapping. |
| Worker is live but outbox delivery is not running | API [durable outbox guide](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/dev/README.md#durable-outbox-delivery) and [migration inventory](../database/migrations.md#foundation-baseline). | Confirm the outbox migration and column grants were applied. Readiness only proves connectivity; the Worker waits for both before polling. |
| An example or screen differs between repositories | Compare the [pinned schema](../contracts/README.md#pin-and-verify-a-revision) and [token snapshots](../design/README.md#shared-tokens). | Record both revisions and the difference before updating anything. Keep installed mobile versions in the compatibility check. |

## Ticket review

This snapshot uses API [`e0464cd`](https://github.com/Gym-One-Fitness/gym-one-fitness-api/commit/e0464cde600244b4fc4bed3ce64914a6cb6abf23), mobile [`9199dbd`](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/commit/9199dbd126e1ecb85ab9fe77dfb1c7b7d8b42da7) and web [`00d03ea`](https://github.com/Gym-One-Fitness/gym-one-fitness-web/commit/00d03eaaf5ea8f7e5b41425968755972b7317f79). Check the live issues for later criteria and evidence. A merged feature can still need verification on a device or in Test.

| Area | Available to inspect | Further evidence |
| --- | --- | --- |
| Shared work | [Docs #4](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/4) publishes the account contract. [Docs #5](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/5) has proposed tokens and accessible states. | Record brand and [manual accessibility checks](../design/README.md#manual-acceptance). Confirm evidence owners for the [discovery register](migration.md#v01-discovery-register) under [docs #6](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/6). |
| API | [Hosts and boundaries #3](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/3), [Compose #4](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/4), [Users #5](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/5), [identity #7](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/7), [account #8](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/8), [failure handling #9](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/9) and [durable outbox #10](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/10). Security audit storage is in memory. | [API #6](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/6) tracks CI coverage. API #10 delivered the fictional outbox proof, migration and grants. [API #11](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/11) prepares Foundation Test and API #12 covers recovery. |
| Mobile | [Shell #2](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/2), [controls #3](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/3) and [encrypted example #4](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/4). | [Mobile #5](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/5) owns the generated client, system browser and callback. [Mobile #6](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/6) owns internal build and distribution evidence. |
| Web | [Portal shells #2](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/2) and [accessible components #3](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/3). | [Web #4](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/4) owns browser sessions and the generated server client. [Web #5](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/5) owns hosted application checks and deployment to Test. |

## Exit evidence

The [Test plan](staging.md) under [docs #7](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/7) specifies a dedicated Railway Hobby workspace in Amsterdam. The project owner must verify [cost, location and isolation](staging.md#before-provisioning) before provisioning. The local stack uses two databases. Test adds a third for [encrypted web sessions](../architecture-decisions/0016-browser-sessions.md). The deployment and recovery checks remain unverified.

Use the [repeatable exercises](staging.md#evidence-required-for-foundation) and collect the following on [docs #9](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/9):

1. **Identify the builds.** Record environment, exact API, identity, worker, web, iOS and Android artefacts, commit IDs, contract revision and required CI links. Identify the fictional fixture by label. Exclude credentials, tokens and private logs.
2. **Prove the boundary.** Under [API #11](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/11), record the applied migrations, isolation from live services, an unauthorised job refusal and a key revocation check. Verify the worker has only its intended access. Rehearse stopping a failed deployment and restoring compatible artefacts.
3. **Compare the clients.** Sign in through each real callback with the same fictional customer. Compare the complete opaque ID returned by the API on all three platforms. Record the match, a rejected untrusted callback and the outcomes for expired authorisation and denied access. Check Back, sign-out, account switching and a late response for stale private content. Verify [session store failure](staging.md#web-session-failure) blocks protected browser requests.
4. **Rehearse recovery.** Under [API #12](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/12), [restore to a separate target](../database/backup-and-recovery.md#foundation-rehearsal), compare control counts, verify refusals and record elapsed time. Preserve the source and keep live integrations disabled.
5. **Record the decision.** For each check give the observed result, evidence link and status. Record pass or hold, remaining risks, owners and next checks. Name each handover that remains blocked and keep unverified evidence visible before advancing to v0.2.
