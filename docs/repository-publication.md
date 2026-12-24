# Repository publication and reserved rights

**15 December 2026 · updated 24 December 2026** · [Audit](../ai/audit/2026/12/AI-2026-0038.md)

The owner explicitly authorised public visibility for docs, API, mobile and web, including the existing prompt audit history. The organisation profile was already public. Treat all repository content, branches, issues and audit entries as public. Never record credentials, personal member data or confidential prompts.

This supersedes earlier instructions describing the docs register as private. Existing historical records describe the visibility at their creation. New sensitive requests must be summarised or redacted before committing. Visibility consent does not authorise publishing future confidential material.

## Current protection

Docs has one long-lived branch, `main`; API, mobile and web retain `dev`, `test` and `main`. Every long-lived branch requires pull requests and resolved review conversations. Force pushes and deletion are disabled and protection applies to administrators. Status checks require up-to-date branches. Required checks are `verify` for docs and mobile, plus `compose` for API. Web has no required status checks while its scaffold has no application suite. The public organisation profile repository is unprotected.

Native approving review count is zero because a fresh AI session using the same GitHub identity cannot approve its own PR. Independent reviewer evidence remains required for changes that need review; documentation-only changes are exempt under the [review authority](review-authority.md). The engineering-evidence workflow is present on API and mobile `dev` pull requests (`evidence` in `.github/workflows/engineering.yml`) as an optional metadata and review-reference job. It is not a required status check; required checks remain the existing status checks above. Add `evidence` as a required check only after the workflow is reviewed as stable across the intended branches. The current controls cannot authenticate an AI model's identity.

## Licence notice

The LICENSE files reserve rights in original project material and grant no general or commercial reuse permission. Copyright is attributed to the respective rights holders pending confirmation of ownership. Third-party components retain their own terms. Separate written permission is required for client deployment or reuse.

Public GitHub repositories permit viewing and forking under the [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service). The notice cannot prevent copying through those platform features or override mandatory legal rights. Confirm legal ownership and obtain qualified review before using it in a commercial agreement.

The licence notices are delivered through reviewed pull requests into each repository's integration branch: `main` for docs and `dev` for API, mobile and web. At 24 December 2026 the notice is merged on docs `main`, API `dev` and mobile `dev`; web PR [#59](https://github.com/Gym-One-Fitness/gym-one-fitness-web/pull/59) and organisation profile PR [#2](https://github.com/Gym-One-Fitness/.github/pull/2) remain open drafts. Production promotion remains a separate release decision; no release or production promotion is authorised by publication.
