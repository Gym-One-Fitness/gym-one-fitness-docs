# Repository publication and reserved rights

**15 December 2026** · [Audit](../ai/audit/2026/12/AI-2026-0038.md)

The owner explicitly authorised public visibility for docs, API, mobile and web, including the existing prompt audit history. The organisation profile was already public. Treat all repository content, branches, issues and audit entries as public. Never record credentials, personal member data or confidential prompts.

This supersedes earlier instructions describing the docs register as private. Existing historical records describe the visibility at their creation. New sensitive requests must be summarised or redacted before committing. Visibility consent does not authorise publishing future confidential material.

## Current protection

The main branch in each project requires pull requests and resolved review conversations. Force pushes and deletion are disabled and protection applies to administrators. Status checks require up-to-date branches. Docs and mobile require the existing verify job. API requires verify and compose. Web has no application suite yet.

Native approving review count is zero because a fresh AI session using the same GitHub identity cannot approve its own PR. Independent reviewer evidence remains required for changes that need review; documentation-only changes are exempt under the [review authority](review-authority.md). The engineering-evidence workflow is pending in the workflow rollout PRs. Add its check as a required status after that workflow is integrated and stable. The current controls cannot authenticate an AI model's identity.

## Licence notice

The LICENSE files reserve rights in original project material and grant no general or commercial reuse permission. Copyright is attributed to the respective rights holders pending confirmation of ownership. Third-party components retain their own terms. Separate written permission is required for client deployment or reuse.

Public GitHub repositories permit viewing and forking under the [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service). The notice cannot prevent copying through those platform features or override mandatory legal rights. Confirm legal ownership and obtain qualified review before using it in a commercial agreement.

The licence notices are prepared in draft PRs and take effect through the reviewed merge workflow. No release or production promotion is authorised by publication.
