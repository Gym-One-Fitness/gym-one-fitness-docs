# Repository publication and reserved rights

**15 December 2026 · integration checks updated 25 December 2026** · [Publication audit](../ai/audit/2026/12/AI-2026-0038.md)

The owner explicitly authorised public visibility for docs, API, mobile and web, including the existing prompt audit history. The organisation profile was already public. Treat all repository content, branches, issues and audit entries as public. Never record credentials, personal member data or confidential prompts.

This supersedes earlier instructions describing the docs register as private. Existing historical records describe the visibility at their creation. New sensitive requests must be summarised or redacted before committing. Visibility consent does not authorise publishing future confidential material.

## Current protection

Docs has one long-lived branch, `main`; API, mobile and web retain `dev`, `test` and `main`. Every long-lived branch in these four repositories requires pull requests and resolved review conversations. Force pushes and deletion are disabled and protection applies to administrators. The public organisation profile repository is unprotected.

The integration branch settings checked on 25 December 2026 require `verify` on docs `main` and mobile `dev`, and both `verify` and `compose` on API `dev`. These checks require an up-to-date branch. Web `dev` has no required status checks. Its [local application suite](https://github.com/Gym-One-Fitness/gym-one-fitness-web/blob/dev/README.md#checks) includes a build and browser tests. Recheck live settings before integration or promotion.

Native approving review count is zero because a fresh AI session using the same GitHub identity cannot approve its own PR. Independent reviewer evidence remains required for changes that need review; documentation-only changes are exempt under the [review authority](review-authority.md). The engineering-evidence workflow is present on API, mobile and web `dev` pull requests (`evidence` in `.github/workflows/engineering.yml`) as an optional metadata and review-reference job. It is not a required status check; required checks remain the existing status checks above. Add `evidence` as a required check only after the workflow is reviewed as stable across the intended branches. The current controls cannot authenticate an AI model's identity.

## Licence notice

The LICENSE files reserve rights in original project material and grant no general or commercial reuse permission. Copyright is attributed to the respective rights holders pending confirmation of ownership. Third-party components retain their own terms. Separate written permission is required for client deployment or reuse.

Public GitHub repositories permit viewing and forking under the [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service). The notice cannot prevent copying through those platform features or override mandatory legal rights. Confirm legal ownership and obtain qualified review before using it in a commercial agreement.

The licence notices are delivered through reviewed pull requests into each repository's integration branch: `main` for docs and the organisation profile, and `dev` for API, mobile and web. At 24 December 2026 the notice is merged on docs `main` ([1754763](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/commit/1754763de47a6eea6e12e71aca12150c5e5fe83f)), API `dev` ([f72b22a](https://github.com/Gym-One-Fitness/gym-one-fitness-api/commit/f72b22a97deb1e6588fd9e25092fb36b5d2b8962)), mobile `dev` ([5e3c1a6](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/commit/5e3c1a6bf8a7078d1e31e47b0220e7ea55673b5d)), web `dev` ([99bf9ed](https://github.com/Gym-One-Fitness/gym-one-fitness-web/commit/99bf9ed52632aea9e6234e8558dcb43c74533c74), [PR #59](https://github.com/Gym-One-Fitness/gym-one-fitness-web/pull/59)) and organisation profile `main` ([d442c12](https://github.com/Gym-One-Fitness/.github/commit/d442c12b332b0e20413937b73f3b7117552d5543), merge of [PR #2](https://github.com/Gym-One-Fitness/.github/pull/2) preserving reviewed commit [0faa7b9](https://github.com/Gym-One-Fitness/.github/commit/0faa7b930393a58bbb0d04409d43c7867eb4c171)). Production promotion remains a separate release decision; no release or production promotion is authorised by publication. Web has no `release-manifests` branch or production release, so the production manifest gate in its engineering workflow is prepared but not exercised live.
