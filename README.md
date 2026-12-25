# Gym One Fitness · Documentation

Gym One Fitness will launch essential web administration alongside the customer mobile app. Both clients share accounts, booking rules and records.

## v0.1 Foundation

Review the [versioned mobile and web wireframes](design/wireframes/README.md). Start with the [internal milestone](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/1). Review the [account contract](contracts/README.md#foundation-account-read), [accessible screen conventions](design/README.md), [discovery register](docs/migration.md#v01-discovery-register) and [Test environment plan](docs/staging.md). Use fictional data only.

Run `npm ci --ignore-scripts` and `npm test` with Node 22.19 or later in the 22.x line. The checks cover the OpenAPI examples, colour contrast, local Markdown links and referenced requirement IDs. External services and device behaviour need separate checks.

## Start here

- [AI change register](ai/README.md) links prompts to commits. See the [audit policy](ai/governance.md) and [reusable prompts](ai/prompts/README.md).
- [Review authority](docs/review-authority.md) permits independent reviews from Astra, Kimi, approved OpenCode models and owner-nominated models at all risk levels, exempts documentation-only changes from independent review and records explicit owner review waivers.
- [Model contingencies](docs/model-contingencies.md) defines Kimi and Gemini roles, owner-nominated reviewers, outage handoffs and review authority.
- [Engineering quality](docs/engineering-quality.md) covers OpenCode safeguards, automated checks, the [ticket template](docs/templates/engineering-ticket.md) and [independent review](docs/templates/independent-review.md).
- [Release manifests](docs/release-manifests.md) decouples API, mobile and web releases, keeps production-only manifests in each deploying repository's non-deployed `release-manifests` branch and leaves the docs repository without manifests.
- [Product roadmap](docs/roadmap.md) defines six production releases and maps requirements to each one.
- [Delivery plan](docs/delivery-plan.md) sets out internal milestones, release checks and the ClubManager handover.
- [Requirements](requirements.md) covers shared features, mobile and web differences, accessibility, privacy and offline use.
- [Authentication and security](authentication-and-security.md) defines sign-in, recovery, session limits, role permissions and verification scenarios.
- [Mobile app completeness](docs/mobile-completeness.md) covers first use, device permissions, interrupted workouts, app updates and support.
- [Booking and gym operations](docs/booking-and-operations.md) covers booking rules, attendance, incidents, inspections and closures.
- [Payments and financial controls](docs/payment-and-finance.md) covers recovery, disputes, reconciliation and period reporting.
- [Membership management](docs/membership-management.md) covers linking, lifecycle changes, prices, agreements and access restrictions.
- [Granular permissions](permissions.md) maps each action to roles, required grants, record limits and acceptance checks.
- [Threat model](docs/threat-model.md) maps risks to release checks. [Security operations](docs/security-operations.md) covers incidents, outages and recovery.
- [Web application](web-application.md) maps the public website, four portals, domain structure and staff onboarding.
- [Architecture decision records](architecture-decisions/README.md) explain accepted choices, alternatives and trade-offs.
- [Migration plan](docs/migration.md) covers replacing ClubLink, reconciling GoCardless collections and checking scanner compatibility.
- [Technology planning](technology-planning.md) distinguishes agreed choices from proposals.
- [Database guide](database/README.md) covers the proposed PostgreSQL schemas, relationships, migrations, security and recovery.
- [API engineering guide](https://github.com/Gym-One-Fitness/gym-one-fitness-api/tree/main/docs) covers solution layout, persistence, HTTP conventions and delivery standards.
- [API contracts](contracts/README.md) outlines how clients and the API should handle bookings, including a race for the last available place.
- The [privacy policy](privacy-policy.md) and [terms of service](terms-of-service.md) are drafts for review before publication.

## Project repositories

| Repository | Scope |
| --- | --- |
| [Mobile](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile) | iOS and Android apps, including offline workout logging |
| [Web](https://github.com/Gym-One-Fitness/gym-one-fitness-web) | Public website and customer, trainer, staff and administrator portals |
| [API](https://github.com/Gym-One-Fitness/gym-one-fitness-api) | Shared ASP.NET Core services, identity and access rules |

## Delivery and booking pilot

Start with the [internal milestones](docs/delivery-plan.md#internal-milestones) and [booking pilot](docs/product-brief.md). The [architecture notes](docs/architecture.md) describe how the clients share data. The [phase mapping](docs/delivery-plan.md#delivery-phases) shows when each portal arrives.

See the [publication and protection record](docs/repository-publication.md) for current settings.

## Rights and permissions

All rights reserved. See [LICENSE](LICENSE). Commercial use and general
reuse require a separate written agreement with the relevant rights
holder. Third-party components retain their own terms. Public visibility
also remains subject to GitHub's platform terms.
