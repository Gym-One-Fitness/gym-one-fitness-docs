# Gym One Fitness · Documentation

Gym One Fitness will launch essential web administration alongside the customer mobile app. Both clients share accounts, booking rules and records.

## Start here

- [Requirements](requirements.md) covers shared features, mobile and web differences, accessibility, privacy and offline use.
- [Authentication and security](authentication-and-security.md) defines sign-in, recovery, session limits, role permissions and verification scenarios.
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

The [product brief](docs/product-brief.md), [delivery plan](docs/delivery-plan.md) and [architecture notes](docs/architecture.md) explore a booking pilot. The requirements above define the wider product scope. The [six phases](docs/delivery-plan.md#delivery-phases) set the delivery order. Exact pilot scope remains open.
