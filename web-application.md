# Gym One Fitness web application

**Accepted 13 December 2026** · Planned product · [Web requirements](requirements.md#web-specific-requirements) · [Delivery phases](docs/delivery-plan.md#delivery-phases)

The first web users will be administrators setting up the gym for the mobile launch. Staff will then use the browser for reception and daily operations, and trainers for planning and reviewing client work. The same application will replace the public website and provide customer self-service in later phases.

**Current preview.** The [Next.js shell](https://github.com/Gym-One-Fitness/gym-one-fitness-web/tree/dev) serves a local directory at `/`, links to each portal layout and demonstrates validation and retry on `/account`. Opening a route exercises navigation only. [Web #4](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/4) covers the [server session boundary](architecture-decisions/0016-browser-sessions.md) and authenticated account read. The public site remains unchanged.

## Addresses and audiences

| Planned address | Purpose | First delivery |
| --- | --- | --- |
| `gymonefitness.co.uk/` | Public website, open to everyone | Phase 2 prototype; phase 4 replacement |
| `gymonefitness.co.uk/account` | Customer portal, including verified non-members | Phase 5 |
| `gymonefitness.co.uk/trainer` | Personal trainer portal | Phase 3 |
| `gymonefitness.co.uk/staff` | Staff portal and reception mode | Phase 3 |
| `gymonefitness.co.uk/admin` | Administration portal | Phase 2 essentials, expanded through phase 6 |
| `auth.gymonefitness.co.uk` | Duende IdentityServer for web and mobile sign-in | Phase 1 |
| `api.gymonefitness.co.uk` | Shared ASP.NET Core API | Phase 1 |

These are target addresses. The [domain decision](architecture-decisions/0002-domains-and-portals.md) covers the transition while the current site still serves the root domain. A v1.0 landing-page prototype may use `/` in a preview or staging environment for client review; it does not change the production root domain or replace the full public website before phase 4.

Use the [Next.js web backend](architecture-decisions/0016-browser-sessions.md) for every portal. Before opening privileged routes, verify isolation from the existing public site.

## First operational workflow

1. An administrator signs in with MFA, selects **Invite staff member** or **Invite personal trainer**, checks the intended recipient, role and location access, and confirms the privilege change with fresh authentication.
2. The administrator can see pending, expired, revoked and accepted invitations. They can revoke or reissue a pending invitation. Reissuing invalidates the previous link.
3. The recipient verifies the invited identity, signs in or registers and enrols in MFA. A matching email alone cannot link an existing account. A pending invitation gives no operational access.
4. The API validates the invitation, recipient and role, records activation once and audits the change. The administrator can review the outcome and withdraw access. Trainer assignments are explicit and separate from onboarding.
5. An administrator configures a plan, a service and a bookable slot, then assigns a trainer where appropriate. A customer books on mobile. The booking appears on the web roster with the same status and remaining capacity.

Phase 2 covers administrator setup and account activation. The staff and trainer workspaces open in phase 3 (v2.0). Programme editing and coaching messages follow in v4.0. See the [release roadmap](docs/roadmap.md). Use [one-time administrator provisioning](authentication-and-security.md#account-and-workforce-lifecycle). Confirm the responsible people, invitation expiry and delivery channel.

## Portal scope

### Public website

- **Discover the gym** through the home page, about page, gallery, opening hours, location, facilities, equipment and contact information.
- **Compare options** through membership plans and prices, trainer profiles, classes and timetables, and service pages including blood work appointments and thermal contrast therapy.
- **Get started** through joining, account registration, sign-in, app downloads, FAQs, news and events. Registration is available without buying a membership. The purchase route still needs agreement.
- **Read policies** through accessible privacy, terms and gym rules pages. Publish only reviewed content. Before replacement, inventory existing URLs, map redirects and verify important links and public search metadata.

Provide responsive pages with meaningful headings, titles and descriptions. Administrators manage approved public content. Keep restricted pages and personal information out of public search results, sitemaps and shared caches.

### Customer portal

- Summarise membership, upcoming appointments, goals and announcements on the dashboard. Provide plan details, upgrades, freezes, renewals and service allowances.
- Create and review workouts, templates and programmes. Compare progress charts, personal records, measurements and private photos. Review assessments, wellness records and released blood work after the required access checks.
- Book classes, personal training and other services. View trainer assignments, shared programmes and messages. Manage bookings, waiting lists and cancellations.
- Offer connections, challenges, leaderboards and achievements. Provide the shop, service packages, vouchers, subscriptions, payments, invoices, receipts and refunds.
- Provide support tickets, account settings, privacy controls and Security & Devices. Use the same account and records as mobile. Show only benefits the current membership permits.

### Trainer portal

Provide a dashboard, assigned client directory, progress charts, assessments, messaging, appointment calendar, availability, attendance and session history. Trainers can maintain exercises and reusable templates, build multi-week programmes and assign them to clients. Provide drag-and-drop editing with an equivalent keyboard and button-based workflow. Check assignment and sharing permissions when opening client data.

### Staff portal

Support customer search, membership verification, manual check-in, occupancy where reliable, guest passes, booking changes, classes, registers, appointments and service availability. Staff can track equipment problems and respond to support tickets. Limit all operations by role and location.

At v1.0, authorised administrators must be able to look up the minimum customer details, verify eligibility, assist entry and correct a visit with a recorded reason. Require individual sign-in and clear the previous customer’s information. Keep the full staff portal for v2.0.

**Reception mode** puts lookup, eligibility, arrival and today’s roster on one screen for shared computers and tablets. Staff use individual sessions. Clear the previous customer’s details between lookups and on lock or sign-out. Exclude private reports and financial dashboards. Reception mode confers no additional permissions.

### Administration portal

Start with staff and trainer onboarding, account access, memberships, pricing, allowances, packages, services, timetables, trainers, rooms, equipment, bookings and rosters. Expand to staff schedules, suspensions, payments, revenue, subscriptions, refunds, retention, demand and growth reports. Support site content, announcements, targeted messages, reviews, moderation, rewards, challenges, audit history, feature controls and future locations.

## Platform priorities

| Workflow | Mobile | Web |
| --- | --- | --- |
| In-gym logging, offline workouts and digital membership card | Primary | Logging supported, card secondary, offline use deferred |
| Health integrations | Device connections | Review permitted synchronised data |
| Programme building and detailed progress comparisons | Supported | Primary |
| Bookings and payments | Supported | Supported |
| Customer management and staff operations | Selected tasks | Primary, including reception |
| Analytics, content and system administration | Limited | Primary |

Design for phones, tablets, keyboards and large displays. Apply the [accessibility requirements](requirements.md#accessibility) to forms, calendars, charts and tables. The [permission matrix](authentication-and-security.md#permission-matrix) applies regardless of the route. A staff booking or administrator role grants no right to read clinical results.

## Verification scenarios

- A staff member cannot issue a privileged invitation, even by directly requesting an admin operation. An expired invitation cannot activate an account. A valid invitation used twice creates one grant and one activation record.
- A trainer loses access to shared progress when the customer withdraws sharing. Changing the URL cannot restore it.
- A receptionist checks in two customers in succession without exposing the first customer’s details. A duplicate submission records one visit.
- A web cancellation appears on mobile. Two simultaneous requests for the last place yield one confirmed booking.
- On a phone, a visitor can find hours, compare plans and register without a membership. A keyboard user can reorder a workout and book a session.
- An unauthenticated request for a private page returns no personal content, including in page metadata.

See the [technology plan](technology-planning.md#web-frontend), [security requirements](authentication-and-security.md) and [API contract notes](contracts/README.md) for implementation boundaries.
