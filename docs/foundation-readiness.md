# Foundation engineering handoff

**15 December 2026 · Review of 24 implementation tickets** · [Foundation epic](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/1) · [Engineering workflow](engineering-quality.md)

Each ticket has acceptance checks. Read the full live issue, including security additions, before implementation. The rows below identify what to verify next. They do not certify completion. Reuse existing work and record any remaining criteria against the exact revision.

## Recommended first trial

Use mobile #3 for a small test-only exercise on the existing controls. Start with the current main revision and inspect existing tests first. Choose an uncovered behaviour such as ignoring a second activation while a request is pending. If already covered, identify another gap before editing. Use fictional fixtures and no external services.

- **AC1** — Demonstrate the behaviour with a focused test that fails when the protection is removed in a disposable copy.
- **AC2** — Run the full mobile checks including the Android preset. Record the result and any device checks outstanding.
- **AC3** — Hand the exact diff and test output to a separate reviewer using the [review template](templates/independent-review.md). Keep the parent ticket open until its remaining criteria have evidence.

## Ticket review

| Ticket | Next check or dependency |
| --- | --- |
| [docs #4](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/4) | Pin the account schema revision and validate success, expiry and denial examples against the API. |
| [docs #5](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/5) | Match shared tokens and interaction states to both wireframes. Capture actual device and keyboard results separately. |
| [docs #6](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/6) | Identify evidence owners for exports, scanner integration and payment scheduling. Keep assumptions explicit. |
| [docs #7](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/7) | Confirm the staging owner, access and rollback process before issuing credentials. |
| [docs #9](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/9) | Require the same fictional ID on all three clients, matching build IDs and recovery evidence before exit. |
| [web #2](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/2) | Start from the placeholder. Establish the locked install and four portal shells before browser tests. |
| [web #3](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/3) | Check skip navigation, visible focus, form errors and narrow layouts against the shared tokens. |
| [web #4](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/4) | Confirm the browser session boundary and approved redirects. Test deep links without leaking private state. |
| [web #5](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/5) | Add CI with the runnable scaffold. Require a production build and portal tests before deploying to isolated staging. |
| [mobile #2](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/2) | Check the existing shell on clean iOS and Android builds. Separate local preview from authenticated evidence. |
| [mobile #3](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/3) | Audit the existing tests before the trial above. Reserve voice, focus and scaled text checks for devices. |
| [mobile #4](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/4) | Repeat account isolation and key loss checks on native builds. Keep test credentials out of logs. |
| [mobile #5](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/5) | Wait for the pinned contract and identity redirects. Exercise cancellation, expired sessions and recovery. |
| [mobile #6](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/6) | Both Jest presets now run in CI. Track generated client consistency, signed internal builds and Maestro evidence separately. |
| [api #3](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/3) | Recheck the existing architecture and host tests before adding code. Keep the negative dependency example. |
| [api #4](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/4) | Attach the Compose smoke run and persistence evidence. Use disposable volumes. |
| [api #5](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/5) | Agree identity storage boundaries first. Test clean migration, repeat execution and the fictional seed against PostgreSQL. |
| [api #6](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/6) | CI now runs format, build and existing tests. Database integration, migration validation, scanning and image evidence remain separate. |
| [api #7](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/7) | Obtain approved callback registrations and test invalid redirect and issuer handling with a fictional identity. |
| [api #8](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/8) | Pin docs #4 and verify successful and denied account reads against the actual host. |
| [api #9](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/9) | Induce a fictional failure and inspect the error and correlated logs for sensitive values. |
| [api #10](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/10) | Prove rollback produces no event. Restart processing after an interrupted acknowledgement and count side effects. |
| [api #11](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/11) | Wait for staging access and deploy the exact tested artefacts. Record rollback evidence. |
| [api #12](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/12) | Use an isolated restore target. Compare counts and migration IDs, then record elapsed recovery time. |
