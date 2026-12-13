# Gym One Fitness · Documentation

Gym One Fitness is planning a mobile app for members, personal trainers and gym staff, followed by a web app using the same accounts and records. This repository holds product requirements, technical decisions and shared API contracts.

## Start here

- [Requirements](requirements.md) covers shared features, mobile and web differences, accessibility, privacy and offline use.
- [Authentication and security](authentication-and-security.md) defines sign-in, recovery, session limits, role permissions and verification scenarios.
- [Technology planning](technology-planning.md) distinguishes agreed choices from proposals.
- [API contracts](contracts/README.md) outlines how clients and the API should handle bookings, including a race for the last available place.
- The [privacy policy](privacy-policy.md) and [terms of service](terms-of-service.md) are drafts for review before publication.

## Project repositories

| Repository | Scope |
| --- | --- |
| [Mobile](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile) | iOS and Android apps, including offline workout logging |
| [Web](https://github.com/Gym-One-Fitness/gym-one-fitness-web) | Future browser experience for members and staff |
| [API](https://github.com/Gym-One-Fitness/gym-one-fitness-api) | Shared ASP.NET Core services, identity and access rules |

## Booking pilot proposal

The [product brief](docs/product-brief.md), [delivery plan](docs/delivery-plan.md) and [architecture notes](docs/architecture.md) explore a booking pilot. The requirements above define the wider product scope. Release priorities are still open.
