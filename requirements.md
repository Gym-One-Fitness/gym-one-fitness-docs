# Gym One Fitness — App Requirements

Status: Initial draft  
Guidance updated: 25 December 2026

## Purpose

Replace ClubLink and the existing gym management system [in stages](docs/migration.md). Build the customer mobile app alongside essential web administration. Expand the web app into the gym’s daily workspace for staff and trainers, replace the public website and deliver customer self-service. See the [agreed delivery phases](docs/delivery-plan.md#delivery-phases).

This document separates shared requirements from mobile-specific and web-specific requirements. Read the [Foundation handoff](docs/foundation-readiness.md) for the current implementation and the [release scenarios](docs/release-scenarios.md) for proposed ways to test later behaviour. Confirm unresolved rules before treating a scenario as an acceptance criterion.

This catalogue defines the intended product scope. The [agreed roadmap](docs/roadmap.md) groups requirements by release. See the [coverage index](docs/roadmap.md#requirement-coverage) and [delivery checks](docs/delivery-plan.md#production-release-checks). Dates and the exact pilot scope remain open.

[Core features](#core-features) · [Fitness](#fitness-and-personal-development) · [Wellness](#health-and-wellness) · [Membership](#membership-and-gym-experience) · [Appointments](#appointments-and-service-entitlements) · [Community](#community-and-engagement) · [Communication](#communication-and-support) · [Payments](#payments-and-commerce) · [Administration](#staff-and-administration) · [App-wide requirements](#app-wide-requirements) · [Mobile](#mobile-specific-requirements) · [Web](#web-specific-requirements)

## Shared requirements

These requirements form the common scope for mobile and the web app. Access depends on the user's account type. Any differences between platforms will be recorded explicitly as planning progresses.

### Core features

| ID | Area | Requirement |
| --- | --- | --- |
| REQ-001 | Authentication | Support email and password, Google and Sign in with Apple on mobile and web. Verify email ownership and support secure account linking and recovery while preserving the same account and history. See [sign-in requirements](authentication-and-security.md#sign-in-and-registration). |
| REQ-002 | Authorisation | Allow one account to hold several of the four roles. Apply the [granular permissions](permissions.md) within the active context under [ADR-0017](architecture-decisions/0017-permissions.md). Enforce the [permission matrix](authentication-and-security.md#permission-matrix) on each API request, including ownership, assignment and sharing checks. |
| REQ-003 | Workout tracking | Users can record and review their workouts. The information captured for each workout is to be defined. |
| REQ-004 | Workout planning | Users can plan workouts. Customers can build their own routines and follow plans assigned by a trainer. |
| REQ-005 | Leaderboards | The app provides leaderboards. Ranking criteria, visibility and participation rules are to be defined. |
| REQ-006 | Achievements | The app supports achievements. Achievement types and earning criteria are to be defined. |
| REQ-007 | User profile | Users have a profile page. Profile fields and visibility rules are to be defined. |
| REQ-008 | Settings | Users have a settings page for managing their preferences. Available settings are to be defined. |
| REQ-009 | Membership management | Customers can view membership status, renewal dates and plan details. Link to plan changes, freeze requests, service allowances and billing. Resolve competing claims through verified review under AUTH-026. See [membership management](docs/membership-management.md) for later changes. |
| REQ-010 | Class and service bookings | Customers can browse the timetable and available appointments, book classes, personal training sessions, blood work appointments and thermal contrast therapy, review or cancel bookings and join waiting lists where offered. |
| REQ-011 | Gym check-in | Members present their mobile QR card to a gym scanner (MOB-005). Check eligibility and location, confirm attendance once and show visit history. Provide assisted entry and audited visit corrections through authorised administrators at launch (WEB-007), then reception (WEB-006). Apply SEC-008. |
| REQ-012 | Personal trainer support | Customers can connect with personal trainers, receive workout plans and share progress. Trainer assignment and access to customer data are to be defined. |
| REQ-013 | Exercise library | Provide exercise instructions, demonstrations and alternatives for different equipment or abilities. Content sources and management responsibilities are to be defined. |
| REQ-014 | Progress tracking | Show workout history, personal bests and progress towards goals. Supported goals and measurements are to be defined. |
| REQ-015 | Notifications | Provide booking reminders, gym announcements and optional workout reminders. Delivery channels and preferences are to be defined for each platform. |
| REQ-016 | Staff and admin tools | Provide tools to manage accounts, memberships, timetables, bookings and gym announcements. Reserve privileged role assignment, access review, workforce session revocation and offboarding for authorised administrators (AUTH-023 to AUTH-025). |
| REQ-017 | Support and gym information | Show opening hours, facilities and contact details, and provide a way to report problems. Support handling and content management are to be defined. |
| REQ-018 | Service catalogue | Authorised staff can add and manage bookable services, including pricing, duration, eligibility, availability and capacity. New services that follow the standard booking process should appear on mobile and web without a new app release. |
| REQ-019 | Blood work results | Store results securely against the correct customer and blood work appointment. Customers can view their own released results and revisit earlier reports by date, including when they have multiple appointments. |

### Fitness and personal development

| ID | Area | Requirement |
| --- | --- | --- |
| REQ-020 | Body measurements | Customers can record weight, body fat percentage, muscle mass and body measurements by date and compare changes over time. |
| REQ-021 | Progress photos | Customers can privately store, compare and delete dated progress photos. Photos stay out of the community feed and trainer views by default. |
| REQ-022 | Goal setting | Customers can set measurable goals with target dates, track milestones and see progress against each target. |
| REQ-023 | Workout templates | Customers can save a routine as a template, duplicate it and adapt it for a new workout without changing earlier logs. |
| REQ-024 | Workout timers | Provide a stopwatch, rest countdowns and configurable interval timers during workouts. |
| REQ-025 | Training programmes | Trainers and authorised gym staff can create multi-week programmes. Customers can follow the schedule and track completed sessions. |
| REQ-026 | Personal records | Automatically detect new personal bests from logged workouts and show a history for each exercise. |
| REQ-027 | Fitness assessments | Trainers can record assessments for assigned customers. Customers can compare their results over time. |
| REQ-028 | Nutrition tracking | Customers can log meals, calories, macronutrients and hydration and review daily totals. |

### Health and wellness

| ID | Area | Requirement |
| --- | --- | --- |
| REQ-029 | Health dashboard | Bring together private health records, measurements and upcoming wellness appointments. Link to released blood work reports under REQ-019. |
| REQ-030 | Blood work trends | Compare the same biomarker across reports while showing each test date, original unit and laboratory reference range. Keep incompatible values separate and link back to the source report. |
| REQ-031 | Screening questionnaires | Customers can complete the relevant questionnaire before a service and see which forms are outstanding. Limit responses to authorised recipients. |
| REQ-032 | Wellness journal | Customers can record and review sleep quality, energy levels, mood, soreness and recovery. |
| REQ-033 | Health documents | Customers can securely store and retrieve health reports and assessment documents. Distinguish customer uploads from provider-issued reports. |
| REQ-034 | Consent management | Customers can choose which health and fitness information to share, review who has access and revoke optional access. Apply changes to subsequent requests on all platforms. |

### Membership and gym experience

| ID | Area | Requirement |
| --- | --- | --- |
| REQ-035 | Live occupancy | Show how busy each gym is when reliable entry and exit data is available. Display the last update and flag unavailable or stale counts. |
| REQ-036 | Popular times | Show typical attendance by day and time using aggregated visit history without identifying individual customers. |
| REQ-037 | Membership freezes | Customers can request a temporary freeze, review the effect on billing and service allowances, and track the outcome. |
| REQ-038 | Guest passes | Customers can invite guests and see whether a pass is available, used or expired. |
| REQ-039 | Referrals | Customers can refer friends and track rewards when a referral qualifies under the gym’s rules. |
| REQ-040 | Membership upgrades | Customers can compare plans, prices and included services and review the effective date and charges before confirming a change. |
| REQ-080 | Membership lifecycle and pricing | Support future starts, expiry, reinstatement, reasoned extensions and exceptional immediate cancellation by authorised operators. Preview prorated plan changes and preserve eligible historic prices. See REQ-037, REQ-040 and REQ-066. |
| REQ-081 | Alternative memberships | Support paid day passes, limited trials and authorised complimentary terms. Enforce eligibility, validity and usage limits without automatic paid conversion. |
| REQ-082 | Membership agreements | Record the exact terms accepted at joining or change. Keep version history available for authorised review and distinguish missing legacy evidence. |
| REQ-083 | Arrears and eligibility | Track balances, grace periods, suspension and recovery. Apply approved entry and booking restrictions independently of account access. |
| REQ-088 | Booking rules | Configure service windows, limits, eligibility and hold expiry. Separate arrival, session attendance and completion. See [booking and gym operations](docs/booking-and-operations.md) and REQ-010. |
| REQ-089 | Booking exceptions | Support eligible transfers, late arrival review, reception walk-ins, no-show review, appeals and time-limited restrictions. Apply monetary consequences under REQ-093. |
| REQ-041 | Equipment reports | Customers can identify equipment or a facility, describe a problem and submit it for staff follow-up. |
| REQ-042 | Facility directory | Customers can browse the equipment, facilities and amenities available at the gym. |

### Appointments and service entitlements

| ID | Area | Requirement |
| --- | --- | --- |
| REQ-043 | Service packages | Customers can purchase a bundle of sessions and see the included services, quantity, price and validity period before purchase. |
| REQ-044 | Service credits and entitlements | Show included membership allowances and purchased credits by service, along with usage, remaining balances, renewal dates and expiry. Show which allowance or payment will cover a booking. |
| REQ-045 | Recurring bookings | Customers can book a repeating appointment and see which individual dates are confirmed, unavailable or awaiting action. |
| REQ-046 | Rescheduling | Customers can change an appointment in one flow. Keep the original booking if the replacement slot cannot be confirmed. Check each affected date against membership validity and resource availability. |
| REQ-047 | Calendar integration | Customers can add confirmed appointments to a personal calendar. Keep health results and private notes out of calendar entries. |
| REQ-048 | Automated waiting lists | When a place opens, automatically offer it to the next eligible customer and communicate the response deadline. Confirm the place against current capacity. Expire declined or unanswered offers and advance the queue once. |
| REQ-049 | Trainer profiles | Customers can compare qualifications, specialisms and available times before choosing a trainer. |
| REQ-050 | Service reviews | Customers can review a completed appointment. Explain who can see their feedback before submission. |
| REQ-051 | Appointment preparation | Show provider-approved preparation instructions and required forms for the booked service. |

### Community and engagement

| ID | Area | Requirement |
| --- | --- | --- |
| REQ-052 | Gym challenges | Customers can join gym challenges, including monthly competitions, and see rules, dates and progress. |
| REQ-053 | Workout streaks | Recognise consistent training and attendance and show how the current streak was calculated. |
| REQ-054 | Rewards | Customers can track points earned and redeem them against eligible services or products. Show the redemption cost before confirmation. |
| REQ-055 | Friends and connections | Customers can manage connections and choose which achievements to share with them. |
| REQ-056 | Community feed | Customers can share milestones with a chosen audience and follow gym updates and event announcements. Provide controls to report inappropriate posts. |
| REQ-057 | Events | Customers can discover and register for competitions, seminars and workshops and review their registrations. |
| REQ-058 | Polls and suggestions | Members can suggest improvements and vote in gym polls. |

### Communication and support

| ID | Area | Requirement |
| --- | --- | --- |
| REQ-059 | Direct messaging | Customers and their assigned personal trainers can message each other privately. Define access to conversation history when an assignment ends. |
| REQ-060 | Notification centre | Users can revisit reminders, announcements and other notifications and distinguish unread items. |
| REQ-061 | Targeted announcements | Authorised staff can address an announcement to selected membership groups or service customers without disclosing recipient lists. |
| REQ-062 | Support tickets | Users can submit a problem, follow replies and status changes, and revisit resolved cases. |
| REQ-063 | Feedback surveys | Staff can collect structured feedback about services and facilities. Tell respondents whether their answers identify them. |

### Payments and commerce

| ID | Area | Requirement |
| --- | --- | --- |
| REQ-064 | Online payments | Customers can pay for memberships, appointments and additional services. Use GoCardless for recurring membership collections. Show the total before confirmation and distinguish pending, successful and failed payments. |
| REQ-065 | Payment history | Customers can review payment attempts and download their invoices, credit notes and receipts for completed payments. |
| REQ-066 | Subscription management | Customers can review recurring membership charges, upcoming renewals and available subscription controls. Customers can schedule cancellation at period end and withdraw it before the cut-off. Show the final charge and access end date. |
| REQ-067 | Discount codes | Customers can apply a code to eligible purchases and see the discount and revised total before payment. |
| REQ-068 | Gift vouchers | Customers can buy and redeem vouchers for eligible gym services and check the remaining value and validity. |
| REQ-084 | Payment recovery | Show pending and failed attempts, retry dates and secure payment method replacement. Reconcile uncertain outcomes before retrying. |
| REQ-085 | Financial history | Maintain a balanced journal, payment allocations and linked corrections. Preserve issued documents and approval evidence. |
| REQ-086 | Payment disputes | Track claims, reversals, deadlines and outcomes. Prevent overlapping refunds and duplicate recoveries. |
| REQ-087 | Settlement and reporting | Reconcile gross collections, fees and net payouts to deposits. Track discrepancies, close periods and provide restricted accounting exports under the [proposed financial controls](docs/payment-and-finance.md). |
| REQ-069 | Gym shop | Customers can browse and purchase gym merchandise, supplements and other products. The product range and fulfilment options remain open. |
| REQ-093 | Booking charges and reversals | Explain approved penalties and restore eligible payments and credits once after cancellation or appeal. Link REQ-044, REQ-070 and REQ-089. |
| REQ-070 | Refunds | Customers can request eligible full or partial refunds and follow the return of money and credits. Authorised staff can review and process requests against the original transaction. |

### Staff and administration

| ID | Area | Requirement |
| --- | --- | --- |
| REQ-071 | Administrative dashboard | Give authorised staff an overview of memberships, attendance, bookings and revenue at the gym within their permissions. |
| REQ-072 | Customer management | Authorised staff can find customer records, check membership status and update permitted account and membership details. |
| REQ-073 | Trainer scheduling | Manage trainer working hours, availability and customer assignments. Check qualified cover for leave or sickness and reflect changes in bookable slots. |
| REQ-074 | Resource management | Manage bookable rooms, equipment and facilities, including closures, turnaround time and conflicts across different services. |
| REQ-075 | Content management | Authorised staff can create, update and publish exercises, announcements, FAQs and gym information. |
| REQ-076 | Reporting and analytics | Analyse retention, attendance, demand for services and membership growth over time using aggregated data where possible. |
| REQ-077 | Audit history | Authorised reviewers can trace sensitive administrative changes by actor, action and time. Protect history from alteration and exclude private health values and message contents (SEC-007). |
| REQ-090 | Inspections and servicing | Schedule checks, track overdue servicing and assign corrective action against failed inspections. |
| REQ-091 | Gym incidents | Record and escalate restricted incident reports. Track ownership, follow-up and closure evidence separately from customer support. |
| REQ-092 | Facility closures | Block affected resources, manage cover or bulk cancellations, notify customers and require authorised reopening. |
| REQ-078 | Maintenance management | Staff can triage equipment reports, track repairs and close resolved issues. Reflect unavailable resources in booking availability. |
| REQ-079 | Feature management | Authorised administrators can enable or disable supported features without an app release. Apply access rules on the server even when a feature is hidden. |

### How service bookings work

Each service defines its duration, availability, capacity, eligibility, cancellation rules and whether it offers a waiting list. A slot can depend on a person, a room or equipment. The server checks availability when confirming a booking so two customers cannot reserve the same exclusive resource at the same time.

For example, a new service that uses a room for 30 minutes can use the existing catalogue and booking flow. A service that produces a private report may need additional controls. Blood work reports follow REQ-019 and PRI-006. Fitness assessments have their own records and access rules.

The proposed results workflow keeps booking confirmation and report availability separate. A customer can see that results are pending until a report is released. The app stores and displays the report as supplied. Automated interpretation is outside the current scope.

### How allowances and payments interact

Authorised staff can configure which services a membership includes, the quantity per period, when allowances renew and any discounts on extra sessions. A plan could include two training sessions per month and one blood work appointment every six months. These figures illustrate the rules the system should support. Actual packages and prices remain open.

- Before confirmation, show the benefit or credit being used and any amount still payable.
- Apply each successful booking or payment once, even after a retry. A failed booking must not consume a credit or leave an unresolved charge without a recovery path.
- When a booking changes, explain how the applicable rules affect credits, charges and refunds. Keep the balance and transaction history consistent across devices.

### Cross-platform continuity

Customers use the same account and underlying data across mobile and web. Memberships, bookings, workout records and progress should remain consistent between them. Synchronisation behaviour and any platform-specific exceptions need to be defined.

## App-wide requirements

Accessibility, privacy and data management apply to mobile and the web app. Offline support starts on mobile. Web offline use is deferred. The detailed criteria below can be refined during delivery.

### Platform support

| ID | Requirement |
| --- | --- |
| APP-001 | The mobile app must support both iOS and Android. Minimum operating system versions and supported device sizes remain to be decided. Essential web administration launches alongside mobile. |

### Preferences, security and operations

| ID | Area | Requirement |
| --- | --- | --- |
| APP-002 | Appearance | Support light and dark modes and a choice to follow the system setting. Maintain accessible contrast in both modes. |
| APP-003 | Units | Let users choose units such as kilograms or pounds and centimetres or inches. Preserve source values and units when changing display preferences, including original laboratory units. |
| APP-004 | Localisation | Prepare text, dates, numbers and currency formatting for additional languages and regions. Launch languages remain open. |
| APP-005 | Multi-factor authentication | Require MFA for trainers, staff and administrators. Encourage it for customers. Support authenticator apps, single-use recovery codes and [fresh authentication for sensitive actions](authentication-and-security.md#fresh-authentication). |
| APP-006 | Session management | Provide [Security & Devices](authentication-and-security.md#sessions-and-devices), new device and suspicious activity alerts, protective locks, verified recovery, individual and global sign-out and server-enforced session limits. Recheck access before accepting queued offline changes. |
| APP-007 | Performance | Define and measure startup time and response times for sign-in, timetable browsing, booking and workout logging under agreed device and network conditions. |
| APP-008 | Reliability | Show actionable errors during interruptions. Preserve pending work and reconcile uncertain outcomes before retrying bookings, payments or redemptions. |
| APP-009 | Scalability | Plan and test for growing membership, peak booking demand and additional services. Agree volumes and response targets before assessing capacity. |
| APP-010 | Multiple locations | Deferred. Launch with one gym. Show its details and check eligibility there. Revisit branch-specific hours, facilities, schedules, staff permissions and membership coverage if Gym One expands. |

### Terms of service

| ID | Requirement |
| --- | --- |
| LEG-001 | Present accessible terms of service before account creation and make them available from settings on mobile and web. Record the accepted version and date, communicate material changes and keep privacy consent separate. See [terms-of-service.md](terms-of-service.md) for the planning draft. |

### Accessibility

Use WCAG 2.2 Level AA as the design and evaluation target for the web app, and apply its relevant criteria to native mobile screens using [W3C WCAG2ICT guidance](https://www.w3.org/WAI/standards-guidelines/wcag/non-web-ict/). This is a product target; accessibility must also be assessed with each platform's assistive technology.

| ID | Requirement |
| --- | --- |
| ACC-001 | Core flows must work with VoiceOver on iOS, TalkBack on Android, and screen readers and keyboard navigation on the web. Controls need meaningful labels, logical focus order and announced errors and status changes. |
| ACC-002 | Support system text scaling without losing information or controls. Use readable contrast, clear language and cues beyond colour alone. |
| ACC-003 | Provide adequately sized interaction targets, alternatives to complex gestures and support for reduced motion. Provide text alternatives for meaningful images and captions or equivalent instructions for exercise media. |
| ACC-004 | Verify authentication, workout logging, bookings, reading blood work reports and account management manually with assistive technology before release, alongside automated checks. Provide a way to report accessibility problems. |

### Privacy and security

The [security requirements](authentication-and-security.md) apply across clients and workers. Review the [threat model](docs/threat-model.md) and rehearse [incident response](docs/security-operations.md) before launch. Apply SEC-013 before accepting files, SEC-015 before processing health data and SEC-016 before registration or messaging as applicable.

| ID | Requirement |
| --- | --- |
| PRI-001 | Collect only data needed for defined features. Record each data category, purpose, source, lawful basis where applicable, access rules and retention period. Assess whether any workout or progress fields reveal health information before collecting them. |
| PRI-002 | Keep personal workout and progress details private by default. Make leaderboard participation optional and explain which information becomes visible. Define customer, trainer, staff and administrator access explicitly; enforce permissions in the backend. |
| PRI-003 | Publish an accessible privacy policy covering collection, use, storage, sharing, retention and user choices. Make it available before registration and from settings on both platforms. Maintain version history and communicate material changes. See [privacy-policy.md](privacy-policy.md). |
| PRI-004 | Explain optional sharing, permissions and notifications where users make choices. Separate consent from policy acknowledgement and record and honour consent withdrawal where consent is used. |
| PRI-005 | Protect data in transit, server storage, backups and device storage using appropriate encryption and platform protections. Restrict operational access, protect sessions and keep sensitive data out of diagnostic logs. Final controls depend on the chosen architecture. |
| PRI-006 | Treat blood work results as private health data. Booking permissions, trainer assignments and administrator roles alone grant no access to reports. Verify access for every report and audit access and changes without recording result values in logs. Exclude results from workout sharing, rankings, notifications and offline workout storage. |
| PRI-007 | Keep wellness records, screening responses, photos and wearable data private by default. A social connection, training assignment or booking alone gives no access. Keep community sharing separate from health permissions and honour withdrawal of optional access. |

### Offline use and synchronisation

| ID | Requirement |
| --- | --- |
| OFF-001 | Mobile users can view previously saved workout plans and exercise instructions and record workouts without an internet connection. Offline video downloads are not assumed. |
| OFF-002 | Show offline status and pending changes. Synchronise queued workouts after reconnection with retries and duplicate prevention. Preserve unsynchronised entries and resolve conflicting edits without silently losing them; the conflict rules remain to be defined. |
| OFF-003 | Clearly mark cached information as potentially outdated. Booking availability, booking changes and membership or entry validation require server confirmation; an offline action must not appear confirmed. Any offline gym-entry mechanism needs a separate design. |
| OFF-004 | Separate local data by account and clear cached personal data on sign-out or account removal. Warn users about unsynchronised entries before they clear data. Recheck authentication and permissions before uploading queued changes. |

### Data management

| ID | Requirement |
| --- | --- |
| DAT-001 | Users can review and correct their profile information and workout records, subject to defined rules for historical results and achievements. |
| DAT-002 | Users can securely request or download an export of their personal data in a commonly usable machine-readable format. Require fresh verification, expiring private delivery and access checks at retrieval (SEC-010). Confirm fields and format. |
| DAT-003 | Users can request account deletion from settings and receive an explanation of what is removed, retained and why. Account deletion and membership cancellation must be explained separately. Apply deletion across live records, processors, caches and backup lifecycles as appropriate. |
| DAT-004 | Define retention and deletion schedules by data category, including inactive accounts, logs and backups. Prevent restored backups from reintroducing deleted accounts into active use. |
| DAT-005 | Maintain protected backups and verify recovery. Set backup frequency and acceptable data loss and recovery times before launch. Record and track data requests and sensitive administrative changes without logging unnecessary personal data. |
| DAT-006 | [Migrate existing gym records](docs/migration.md) with legacy ID mapping, repeatable dry runs and reconciliation. Verify membership links and staff access separately. Test recovery before transferring responsibility for live records. |
| DAT-007 | Reconcile recurring payments against GoCardless. Preserve payment history and ensure one active collection schedule per obligation during handover (REQ-064 and REQ-065). |

## Mobile-specific requirements

Mobile is the first customer app. Administrators use the web app from the same phase.

| ID | Area | Requirement |
| --- | --- | --- |
| MOB-001 | Mobile experience | Provide the shared functionality through an interface suited to mobile screens and touch interaction on iOS and Android. Minimum operating system versions and supported device sizes are to be decided. |
| MOB-002 | Biometric access | Support optional device biometrics for returning users on compatible devices, with a fallback and separate checks for actions that require fresh authentication. |
| MOB-003 | Digital wallet | Support adding the membership card to Apple Wallet and Google Wallet. Define updates and revocation when membership status changes. |
| MOB-004 | Wearables and fitness platforms | Evaluate Apple Health, Health Connect and fitness devices. Let customers select data types and disconnect supported integrations. Define how to avoid double-counting imported workouts. |
| MOB-005 | Digital membership card | Make the QR card easy to open from the dashboard for presentation to a gym scanner. Show membership status, check-in confirmation and accessible instructions if the code expires or reception assistance is needed (REQ-011). |
| MOB-006 | Onboarding and navigation | Support skippable setup, member and non-member home states, accessible navigation, unsaved changes and independent recovery of failed sections. |
| MOB-007 | App links and return journeys | Validate destinations, resume after sign-in only for the authorised account and handle stale or unavailable content safely. |
| MOB-008 | Device permissions and privacy | Request permissions in context, respect refusal and revocation, protect private previews and provide alternatives. Keep the notification centre available without push. |
| MOB-009 | Session continuity | Resume interrupted workouts and timers across backgrounding and restarts. Distinguish saved changes from failed writes. |
| MOB-010 | Local data recovery | Expose sync and conflict status. Protect pending work during storage pressure, cache clearing and upgrades. Explain device replacement limits. |
| MOB-011 | App compatibility and outages | Distinguish optional updates, incompatible operations and service interruptions. Preserve offline work and offer an accessible recovery route. |
| MOB-012 | Mobile support | Provide signed-out help, gym contact details and customer-controlled sharing of sanitised diagnostics. |

See [mobile acceptance scenarios](docs/mobile-completeness.md) for release checks. Open decisions include

- Minimum supported iOS and Android versions and device sizes.
- QR expiry and renewal, scanner compatibility and the staff procedure during outages.
- Reminder defaults, support contact routes and ownership of maintenance notices.
- Offline storage limits, cache expiry and synchronisation conflict rules for the agreed offline workout features.
- Which wearable integrations and data types to support first, and how the gym’s entry system will validate wallet passes.

## Web-specific requirements

One responsive web application serves five audiences. See the [portal scope and verification scenarios](web-application.md) and [architecture decisions](architecture-decisions/README.md).

| ID | Area | Requirement |
| --- | --- | --- |
| WEB-001 | Browser access | Provide an alternative way to access the shared functionality through a web browser. Any differences in feature availability must be agreed and documented. |
| WEB-002 | Web experience | Adapt layouts and navigation for browser use, including larger screens and keyboard and mouse interaction. Supported browsers and screen sizes are to be decided. |
| WEB-003 | Public website | Replace the public site at `/` with searchable, accessible gym, service, membership and joining pages. Authorised editors manage public content under REQ-075. |
| WEB-004 | Customer portal | Use `/account` for registration, bookings, plans, progress, wellness, payments, community, support and security settings. Respect membership eligibility and private record access. |
| WEB-005 | Trainer portal | Use `/trainer` for assigned customers, authorised progress, programme editing, scheduling, attendance and messaging. Provide keyboard alternatives to dragging exercises. |
| WEB-006 | Staff portal | Use `/staff` for membership checks, check-in, bookings, rosters, guest passes, occupancy, support and maintenance. Include reception mode for shared devices with individual staff sessions. |
| WEB-007 | Administration portal | Use `/admin` for access management, memberships, pricing, services, resources and schedules. Expand to finance, reporting, communications, moderation, content, security, feature controls and locations. |
| WEB-008 | Staff and trainer onboarding | Administrators can invite staff and trainers, track, revoke or reissue invitations, review activation and withdraw access. Require verified identity and MFA before granting privileges. See REQ-016 and AUTH-006. |
| WEB-009 | Shared records | Web changes to availability, membership eligibility and bookings must appear in mobile workflows and vice versa. The shared API must apply the same access rules and prevent duplicate bookings. |

Browser versions, browser check-in and wallet behaviour, notification channels and any later offline web support remain open.

## Account types

- Customer
- Personal trainer
- Staff member
- Administrator

From the initial release, non-members can register as customers without an invitation or membership purchase. Once verified, they can browse services and membership options. Account registration alone grants no gym entry or membership benefits. A gym membership and a user account have [separate states](authentication-and-security.md#account-and-membership-states).

Administrators control privileged roles. These four roles are the full account model. There is no dedicated healthcare provider role. Blood work reports remain subject to PRI-006.

## Questions for future discussion

- How should customers verify and link an existing gym membership?
- Which staff grants, limits, expiry and review intervals should the gym approve?
- What workout information should users track, and how should workout plans work?
- How should trainers create, assign and update customer workout plans?
- How should leaderboard rankings and achievements be calculated?
- What profile information should be visible to other users?
- Which preferences and account controls should appear in settings?
- Who controls the GoCardless account and schedules collections today? Which provider will handle one-off payments and refunds?
- How should credits roll over, expire or return after cancellations? How do freezes, plan changes, discounts and rewards affect balances?
- How will staff moderate the feed and reviews, handle reports and respond to support tickets?
- What data will support occupancy estimates at the gym?
- Which services are included in membership or charged separately? Which providers, rooms, capacity limits, waiting lists and cancellation rules apply to each?
- Who supplies, verifies, releases and corrects blood work results? Should the app accept provider uploads, a lab integration or customer uploads, and in what format?
- How will the provider release process preserve [owner-only access](permissions.md#coaching-and-private-records)? How long should reports be kept, and how will exports, deletion requests and account closure affect them?
- Can staff confirm the ClubManager dashboard, available exports, authorised API access and scanner model?
- What jurisdiction, user age range, legal organisation and privacy contact apply to the service?
- Which data fields are necessary, how long should each category be retained, and which providers and storage regions will be used?
- What performance targets, backup recovery targets and detailed accessibility acceptance criteria should apply?
- Which mobile features and essential administrator tasks belong in the first pilot?

## Decisions still open

The initial platform serves one gym. [APP-010 is deferred](architecture-decisions/0010-single-gym.md). Minimum OS versions, exact data fields, retention periods, offline conflict behaviour, recovery targets and exact pilot features still need decisions. The privacy policy is a working draft and must reflect the actual service before publication.

## Technology planning

The [technology plan](technology-planning.md) distinguishes the implemented Expo, Next.js and ASP.NET Core foundations from future integration. Duende IdentityServer and ASP.NET Core Identity use a separate [PostgreSQL store](database/schemas/identity.md). Community Edition remains subject to eligibility and approval. The [Next.js backend](architecture-decisions/0016-browser-sessions.md) will own encrypted web sessions in a third database. The [Foundation Test plan](docs/staging.md) uses Railway. Production hosting remains open.
