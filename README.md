# Gym One Fitness

This project covers a public website, a member booking experience on web and mobile, and a staff workspace for a local gym. Gym One Fitness is the working name, taken from the workspace folder. The product scope is a draft for discussion with the gym.

## Project documents

- [Product brief](docs/product-brief.md) covers audiences, MVP scope, and release checks.
- [Delivery plan](docs/delivery-plan.md) covers discovery questions, milestones, and the first backlog.
- [Architecture](docs/architecture.md) covers ownership of data, client boundaries, and technology choices still to make.
- [API contract workspace](contracts/README.md) records the first interactions the web and mobile apps need to share.

## Repository layout

| Path | Ownership | GitHub repository |
| --- | --- | --- |
| `.` | Product decisions, delivery planning, and shared API contracts. | [Project](https://github.com/Gym-One-Fitness/gym-one-fitness) |
| `apps/web` | Public website and the member and staff workflows. | [Web app](https://github.com/Gym-One-Fitness/gym-one-fitness-web) |
| `apps/mobile` | Member app. | [Mobile app](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile) |

The two app folders have their own Git histories. Run `git status` inside the folder you intend to change. The project repository ignores both app folders. With GitHub access to all three repositories, run these commands from the directory where you keep your projects to recreate the workspace.

```sh
git clone https://github.com/Gym-One-Fitness/gym-one-fitness.git
cd gym-one-fitness
git clone https://github.com/Gym-One-Fitness/gym-one-fitness-web.git apps/web
git clone https://github.com/Gym-One-Fitness/gym-one-fitness-mobile.git apps/mobile
```

The first milestone is to walk through the gym’s current membership and booking process and confirm a single end-to-end workflow for the pilot.
