# Gym One Fitness

This project covers a public website, a member booking experience on web and mobile, and a staff workspace for a local gym. Gym One Fitness is the working name, taken from the workspace folder. The product scope is a draft for discussion with the gym.

## Project documents

- [Product brief](docs/product-brief.md) covers audiences, MVP scope, and release checks.
- [Delivery plan](docs/delivery-plan.md) covers discovery questions, milestones, and the first backlog.
- [Architecture](docs/architecture.md) covers ownership of data, client boundaries, and technology choices still to make.
- [API contract workspace](contracts/README.md) records the first interactions the web and mobile apps need to share.

## Repository layout

| Path | Ownership |
| --- | --- |
| `.` | Project repository for product decisions, delivery planning, and shared API contracts. |
| `apps/web` | Web repository for the public website and the member and staff workflows. |
| `apps/mobile` | Mobile repository for the member app. |

The two app folders have their own Git histories. Run `git status` inside the folder you intend to change. The project repository ignores both app folders. Once hosted remotes are chosen, clone the three repositories independently and place the app checkouts at the paths above to recreate this workspace.

The first milestone is to walk through the gym’s current membership and booking process and confirm a single end-to-end workflow for the pilot.
