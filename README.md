# Gym One Fitness · Documentation

Gym One Fitness is building an iOS and Android app for members and a web application for the gym team. The first public release pairs workout logging and class booking on mobile with essential web administration. Both clients will use the same accounts, records and booking rules.

## v0.1 Foundation

**Internal development · 25 December 2026.** The API can resolve a fictional customer from a validated access token. Mobile previews an account and saves an encrypted example locally. Web previews portal navigation and form validation. Neither preview signs in to the API. The [Foundation handoff](docs/foundation-readiness.md) explains how to run each part and what remains before the [cross-client demonstration in Test](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/9). Use fictional data only.

## Find your starting point

| I want to… | Start here | Then check |
| --- | --- | --- |
| Understand the product | [Roadmap](docs/roadmap.md) and [requirements](requirements.md) | [Milestones and handover](docs/delivery-plan.md) · [Booking pilot](docs/product-brief.md) |
| Run a preview or investigate a failure | [Local setup and checks](docs/foundation-readiness.md#local-setup-and-checks) | [Account request](docs/architecture.md#foundation-account-request) · [API contract](contracts/README.md#foundation-account-read) |
| Design a screen | [Wireframes](design/wireframes/README.md) and [accessible controls](design/README.md) | [Mobile journeys](docs/mobile-completeness.md) · [Web portals](web-application.md) |
| Trace a rule to a test | [Release scenarios](docs/release-scenarios.md) | [Permission checks](permissions.md) · [Threat model](docs/threat-model.md) |
| Understand a technical choice | [System boundaries](docs/architecture.md) and [technology plan](technology-planning.md) | [Decision records](architecture-decisions/README.md) · [Database guide](database/README.md) |
| Prepare a pilot or investigate an incident | [Discovery register](docs/migration.md#v01-discovery-register) and [Test environment plan](docs/staging.md) | [Security operations](docs/security-operations.md) · [Recovery rehearsal](database/backup-and-recovery.md) |
| Plan or submit a change | [Engineering quality](docs/engineering-quality.md) and [Git workflow](docs/git-workflow.md) | [Ticket](docs/templates/engineering-ticket.md) · [Review](docs/templates/independent-review.md) · [Release manifests](docs/release-manifests.md) |
| Verify a feature or release | [Ticket testing and bundled Test verification](docs/release-candidate-verification.md) | [Release candidate](docs/templates/release-candidate-ticket.md) · [Test deployment record](docs/templates/test-deployment-record.md) · [Release checklist](docs/templates/release-checklist.md) |

## Gym policies and open decisions

- [Memberships](docs/membership-management.md), [booking and operations](docs/booking-and-operations.md) and [payments](docs/payment-and-finance.md) cover the rules the gym needs to agree, including cancellations, credits, failed collections and closures.
- [Authentication and security](authentication-and-security.md) defines sign-in, recovery, session limits and access. Review [outstanding decisions](docs/release-scenarios.md#decisions-before-using-real-data) before using real records. The [privacy policy](privacy-policy.md) and [terms of service](terms-of-service.md) are drafts.

## Project repositories

These are independent Git repositories. Follow the branch links to see current development. The application repositories reserve `main` for production.

| Repository | Integration branch | Responsibility |
| --- | --- | --- |
| Documentation | `main` | Product scope, architecture, design and the canonical OpenAPI contract |
| [Mobile](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/tree/dev) | `dev` | Expo Router, native controls and encrypted storage |
| [Web](https://github.com/Gym-One-Fitness/gym-one-fitness-web/tree/dev) | `dev` | Next.js portal directory and four layouts, with the public site planned for a later phase |
| [API](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/dev) | `dev` | ASP.NET Core hosts, modules, migrations and [engineering guides](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/dev/docs) |
| [Organisation profile](https://github.com/Gym-One-Fitness/.github/tree/main/profile) | `main` | Public overview and indicative delivery windows |

## Check a documentation change

Use Node 22.19 or later in the 22.x line and npm. Run these commands at the root of this repository:

```sh
npm ci --ignore-scripts
npm test
git diff --check
```

The tests check [local Markdown links, headings, requirement IDs and roadmap coverage](tests/docs.test.mjs), [contract examples](tests/account.test.mjs), [colour contrast](tests/contrast.test.mjs), [audit records](tests/audit.test.mjs) and [publication guidance](tests/public-guidance.test.mjs). Check cross-repository links against their named branch or revision separately. For a new requirement, preserve existing IDs, add its primary release to the [coverage index](docs/roadmap.md#requirement-coverage) and update affected checks. A change to the published contract also needs a [compatibility review](contracts/README.md#pin-and-verify-a-revision).

For AI-assisted work, follow the [audit policy](ai/governance.md), [change register](ai/README.md), [prompt library](ai/prompts/README.md), [review authority](docs/review-authority.md) and [model contingencies](docs/model-contingencies.md). The [publication record](docs/repository-publication.md) lists branch protections. Keep credentials and identifiable records out of all five repositories.

After committing, run `node scripts/audit-history.mjs` from docs with [all five full checkouts](docs/foundation-readiness.md#local-setup-and-checks) side by side. It inspects all local refs. For a missing revision, check whether its branch or PR history has been fetched. For an unknown audit ID, compare the commit trailers with the register on the relevant docs branch. Record unresolved differences separately from `npm test`.

## Rights and permissions

All rights reserved. See [LICENSE](LICENSE). Commercial use and general
reuse require a separate written agreement with the relevant rights
holder. Third-party components retain their own terms. Public visibility
also remains subject to GitHub's platform terms.
