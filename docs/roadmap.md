# Gym One Fitness product roadmap

**Agreed 13 December 2026** · Single gym · Six cumulative production releases

The first release gives members a daily workout and booking app. The third targets independence from ClubManager. The sixth prepares Gym One to demonstrate the product to other gyms. The [delivery plan](delivery-plan.md) covers internal milestones, release checks and the existing web phases. Dates and pilot participants remain open.

| Version | Release | Main outcome |
| --- | --- | --- |
| [v0.1](#foundation) | Foundation | Developers and testers can exercise a shared account across clients. |
| [v1.0](#gym-one-essentials) | Gym One Essentials | Members log workouts and book classes. Administrators operate the launch. |
| [v2.0](#gym-operations) | Gym Operations | Reception and trainers run daily visits, appointments and schedules. |
| [v3.0](#memberships-and-commerce) | Memberships and Commerce | The gym manages joining, memberships and collections through its own platform. |
| [v4.0](#coaching-and-wellness) | Coaching and Wellness | Members and trainers work together on programmes. Members access private results. |
| [v5.0](#community-and-engagement) | Community and Engagement | Members participate in challenges, connect and earn rewards. |
| [v6.0](#business-intelligence-and-commercial-readiness) | Business Intelligence and Commercial Readiness | Managers analyse performance and demonstrate the product using fictional data. |

## Every production release

Apply the [app-wide requirements](../requirements.md#app-wide-requirements) to each feature as it ships. Preserve earlier capabilities throughout subsequent releases.

- **Access and usability.** Support iOS and Android, responsive web interfaces, light and dark themes, accessible navigation, text scaling, contrast, units and localised formatting. Verify VoiceOver, TalkBack and keyboard journeys.
- **Accounts and privacy.** Support email and password, Google and Apple, recovery, session controls, MFA and server-side permissions. Provide accessible terms and privacy information, separate consent choices, exports, corrections and deletion requests.
- **Reliable operation.** Keep saved mobile workouts available offline in encrypted account-specific storage. Recheck permissions and deduplicate changes on reconnect. Show pending outcomes until the server confirms bookings, payments and entry.
- **Delivery and recovery.** Maintain compatible versioned contracts, automated tests and CI/CD across separate Development, Test and Production environments. Measure performance, monitor failures, audit sensitive changes and rehearse backup restoration.

## Foundation

**v0.1 · Internal only.** Establish the modular ASP.NET Core API, PostgreSQL, EF Core migrations, Duende IdentityServer, ASP.NET Core Identity, permissions, OpenAPI, error handling, logging, background work and automated tests. Scaffold Expo navigation, accessible components, secure and offline storage, and generated clients. Set up Next.js portal navigation, a shared design language and sign-in integration.

Provide Docker Compose, GitHub Actions, secret management, Test and recovery configuration. See the [Foundation handoff](foundation-readiness.md) for current capabilities and the outstanding demonstration in Test. The [internal milestones](delivery-plan.md#internal-milestones) build on this foundation through beta.

## Gym One Essentials

**v1.0 · Members, prospective customers and administrators**

- **Mobile continuity.** Follow the [mobile acceptance scenarios](mobile-completeness.md) for navigation, denied permissions, interrupted workouts, upgrades and help.
- **Home and account.** Welcome members with today's workout, membership status, upcoming bookings, announcements, opening hours and quick actions. Allow non-member registration, verified membership linking, optional biometric unlock, profiles, preferences and device management.
- **Training.** Browse exercises, build plans and templates, log sets, repetitions and weights, run rest timers, and review workout history and personal records. Support offline logging, sync, weight and basic measurements, progress charts and goals.
- **Visits and classes.** Show membership details, the digital card, scanner-based QR entry and visit history. Browse the timetable, book and cancel eligible classes, see upcoming bookings, and receive confirmations, reminders and announcements through push and the notification centre.
- **Essential web administration.** Provide assisted entry, eligibility checks and audited attendance corrections for members who need help. Manage customers, roles, staff and trainer invitations, plans, trainer assignments, exercises, services, schedules, rosters and announcements.
- **Public landing-page prototype.** Deliver the landing page for client review during v1.0. Use approved or clearly fictional content and verify accessibility and responsive layouts. The full public-site replacement, joining workflows, editorial publishing and production migration remain in v3.0; no live cutover is implied by the prototype.

ClubManager remains operational. Keep unverified membership, scanner or booking integrations in a controlled pilot. Assign one authoritative system to each live workflow. Basic leaderboards and achievements are an optional early experiment. Their committed release is v5.0.

## Gym Operations

**v2.0 · Reception, trainers, administrators and customers**

- **Reception.** Search customer records, check eligibility, handle scans and manual visits, review attendance, manage guests, bookings, waiting lists, support and maintenance. Show occupancy only with reliable arrival and departure data.
- [Booking and gym operations](booking-and-operations.md) include attendance appeals, inspections, restricted incident review and facility closures.
- **Workforce and resources.** Manage staff, qualifications, specialisms, trainer profiles, hours, availability, assigned customers, appointments and attendance. Manage facilities, equipment, resource conflicts, eligibility rules, feature controls, audit history and operational reports.
- **Services.** Book personal training, thermal contrast therapy and blood work appointments. Support recurring dates, rescheduling, automatic waiting lists, calendar integration and preparation instructions. Private report delivery follows in v4.0.
- **Transition.** Rehearse and transfer verified customer, booking, attendance and access workflows. Reconcile memberships and onboard staff. Keep recurring billing with its existing operator until the financial handover.

## Memberships and Commerce

**v3.0 · Customers, administrators, reception and owners**

- **Membership lifecycle.** Compare plans, join online, handle joining fees, renewals, upgrades, downgrades, freezes, cancellations, entitlements, promotions and failed payments.
- [Membership rules](membership-management.md) cover future starts, protected prices, agreement history, passes, trials, complimentary access and arrears.
- **Billing.** Manage GoCardless mandates and subscriptions, one-off payments, receipts, invoices, payment history, refunds, adjustments, outstanding balances, financial audits and reconciliation. Confirm the one-off provider separately. Proposed [financial controls](payment-and-finance.md) cover recovery, disputes, the journal and period close.
- **Purchases.** Sell service packages, personal training bundles, credits and gift vouchers. Track balances, allowances, redemptions and discounts.
- **Public website.** Replace the homepage and publish facilities, hours, services, trainers, timetables, pricing, joining and enquiry pages. Include content editing, search visibility and redirects.
- **Retirement.** Complete remaining customer and financial imports, verify payment schedules and obtain staff acceptance. Retire ClubManager only after the [billing handover](migration.md#billing-handover) and operational checks pass. Retain GoCardless.

## Coaching and Wellness

**v4.0 · Customers, trainers and wellness service users**

- **Coaching.** Assign and version programmes, review adherence and authorised progress, exchange feedback and messages, record fitness assessments and set individual goals.
- **Fitness and nutrition.** Add progress photos, detailed measurements, training volume, frequency and strength trends. Provide food diaries, meal history, calories, macronutrients and nutrition goals. Validate Apple Health and Android Health Connect integrations and consent before enabling them.
- **Private wellness.** Add screening, wellness journals, a health dashboard, protected documents, released blood work reports, biomarker history, reference ranges and compatible comparisons. Confirm report provenance, release authority and privacy controls first.
- **Customer portal.** Deliver self-service for bookings, memberships, payments, workouts, programmes, progress, health records and account security. Apply subsequent community features as they ship.

## Community and Engagement

**v5.0 · Members and the gym community**

- Introduce leaderboards, achievements, badges, training and attendance streaks, monthly challenges, competitions, points and reward redemption.
- Add connections, audience-controlled posts, milestones, events, group challenges, polls, suggestions, moderation and privacy controls.
- Deliver referrals, targeted announcements, feedback surveys, reviews, personalised reminders, popular times and supported Apple Wallet and Google Wallet passes.
- Launch the shop with merchandise, supplements, purchases, order history and collection management.

## Business Intelligence and Commercial Readiness

**v6.0 · Owners, managers and prospective clients**

- Report revenue, recurring income, retention, churn, acquisition, attendance, peak hours, trainer utilisation, service profitability, cancellations, payment arrears and financial exports.
- Automate renewal reminders, retention and re-engagement campaigns, scheduled reports and operational alerts through configurable policies.
- Provide isolated demos with fictional records, configurable branding and features, infrastructure as code, repeatable deployments, technical guides, customer onboarding and operational runbooks. Review third-party licensing before distribution.

Keep [one gym](../architecture-decisions/0010-single-gym.md) in scope. Revisit deployment and data isolation before signing an independent client. Multi-tenancy and additional branches require separate decisions.

## Requirement coverage

Use the [requirements catalogue](../requirements.md) for detailed rules. This index groups each ID once by its main delivery point. Some capabilities start smaller and expand later, such as basic payments before shop orders, administrator tools before financial reporting, and trainer schedules before programme editing. Ranges are inclusive.

| Scope | Requirement IDs |
| --- | --- |
| Every production release, where applicable | REQ-001–REQ-002, REQ-007–REQ-008, REQ-077, APP-001–APP-009, LEG-001, ACC-001–ACC-004, PRI-001–PRI-007, OFF-001–OFF-004, DAT-001–DAT-005, MOB-001–MOB-002, WEB-001–WEB-002, WEB-009 |
| v1.0 | REQ-003–REQ-004, REQ-009–REQ-011, REQ-013–REQ-018, REQ-020, REQ-022–REQ-024, REQ-026, REQ-060, REQ-088, MOB-005–MOB-012, WEB-007–WEB-008 |
| v2.0 | REQ-012, REQ-035, REQ-038, REQ-041–REQ-042, REQ-045–REQ-049, REQ-051, REQ-062, REQ-071–REQ-074, REQ-078–REQ-079, REQ-089–REQ-092, DAT-006, WEB-005–WEB-006 |
| v3.0 | REQ-037, REQ-040, REQ-043–REQ-044, REQ-064–REQ-068, REQ-070, REQ-075, REQ-080–REQ-087, REQ-093, DAT-007, WEB-003 |
| v4.0 | REQ-019, REQ-021, REQ-025, REQ-027–REQ-034, REQ-059, MOB-004, WEB-004 |
| v5.0 | REQ-005–REQ-006, REQ-036, REQ-039, REQ-050, REQ-052–REQ-058, REQ-061, REQ-063, REQ-069, MOB-003 |
| v6.0 | REQ-076 |
| Deferred | APP-010 |
