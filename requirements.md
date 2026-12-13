# Gym One Fitness — App Requirements

Status: Initial draft  
Last updated: 13 December 2026

## Purpose

Build a mobile app for a local gym that supports member fitness activities and gym operations, with access appropriate to each user's account type. In the longer term, build a web app that provides an alternative way to access the service.

This document separates shared requirements from mobile-specific and web-specific requirements. Most functionality is expected to be shared. Detailed behaviour, platform differences and acceptance criteria are still to be defined.

The features below are in the intended product scope. Their inclusion does not mean they must all ship in the first release; release priorities remain to be agreed.

## Shared requirements

These requirements form the common scope for mobile and the future web app. Access depends on the user's account type. Any differences between platforms will be recorded explicitly as planning progresses.

| ID | Area | Requirement |
| --- | --- | --- |
| REQ-001 | Authentication | Users can authenticate to access their accounts. The sign-in methods and account registration and recovery flows are to be decided. |
| REQ-002 | Authorisation | Access to features and data is controlled by account type, supporting customer, personal trainer, staff member and administrator accounts. Specific permissions are to be defined. |
| REQ-003 | Workout tracking | Users can record and review their workouts. The information captured for each workout is to be defined. |
| REQ-004 | Workout planning | Users can plan workouts. Plan structure and any personal trainer involvement are to be defined. |
| REQ-005 | Leaderboards | The app provides leaderboards. Ranking criteria, visibility and participation rules are to be defined. |
| REQ-006 | Achievements | The app supports achievements. Achievement types and earning criteria are to be defined. |
| REQ-007 | User profile | Users have a profile page. Profile fields and visibility rules are to be defined. |
| REQ-008 | Settings | Users have a settings page for managing their preferences. Available settings are to be defined. |
| REQ-009 | Membership management | Customers can view membership status, renewal dates and plan details. Whether joining, payments and cancellations are handled within the apps remains to be decided. |
| REQ-010 | Class and service bookings | Customers can browse the timetable and available appointments, book classes, personal training sessions, blood work appointments and thermal contrast therapy, review or cancel bookings and join waiting lists where offered. |
| REQ-011 | Gym check-in | Support gym check-in using a digital membership card or QR code, with attendance history. The check-in method and any integration with gym equipment or existing systems are to be defined. |
| REQ-012 | Personal trainer support | Customers can connect with personal trainers, receive workout plans and share progress. Trainer assignment and access to customer data are to be defined. |
| REQ-013 | Exercise library | Provide exercise instructions, demonstrations and alternatives for different equipment or abilities. Content sources and management responsibilities are to be defined. |
| REQ-014 | Progress tracking | Show workout history, personal bests and progress towards goals. Supported goals and measurements are to be defined. |
| REQ-015 | Notifications | Provide booking reminders, gym announcements and optional workout reminders. Delivery channels and preferences are to be defined for each platform. |
| REQ-016 | Staff and admin tools | Provide tools to manage accounts, memberships, timetables, bookings and gym announcements. Permissions for staff members and administrators are to be defined separately. |
| REQ-017 | Support and gym information | Show opening hours, facilities and contact details, and provide a way to report problems. Support handling and content management are to be defined. |
| REQ-018 | Service catalogue | Authorised staff can add and manage bookable services. New services that follow the standard booking process should appear on mobile and web without a new app release. |
| REQ-019 | Blood work results | Store results securely against the correct customer and blood work appointment. Customers can view their own released results and revisit earlier reports by date, including when they have multiple appointments. |

### How service bookings work

Each service defines its duration, availability, capacity, eligibility, cancellation rules and whether it offers a waiting list. A slot can depend on a person, a room or equipment. The server checks availability when confirming a booking so two customers cannot reserve the same exclusive resource at the same time.

For example, a new service that uses a room for 30 minutes can use the existing catalogue and booking flow. A service that produces a private report may need additional controls. Only blood work includes results in the current scope.

The proposed results workflow keeps booking confirmation and report availability separate. A customer can see that results are pending until a report is released. The app stores and displays the report as supplied. Automated interpretation is outside the current scope.

### Cross-platform continuity

The planning assumption is that users will use the same account and underlying data across mobile and web. Memberships, bookings, workout records and progress should remain consistent between them. Synchronisation behaviour and any platform-specific exceptions need to be defined.

## App-wide requirements

Accessibility, privacy and data management apply to mobile and the future web app. Offline support is included in scope; the initial baseline below focuses on mobile, with web offline support to be decided. The detailed criteria below are an initial planning baseline and can be refined together. Release priorities remain open.

### Platform support

| ID | Requirement |
| --- | --- |
| APP-001 | The mobile app must support both iOS and Android. Minimum operating system versions and supported device sizes remain to be decided. The longer-term web app remains a separate delivery goal. |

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

| ID | Requirement |
| --- | --- |
| PRI-001 | Collect only data needed for defined features. Record each data category, purpose, source, lawful basis where applicable, access rules and retention period. Assess whether any workout or progress fields reveal health information before collecting them. |
| PRI-002 | Keep personal workout and progress details private by default. Make leaderboard participation optional and explain which information becomes visible. Define customer, trainer, staff and administrator access explicitly; enforce permissions in the backend. |
| PRI-003 | Publish an accessible privacy policy covering collection, use, storage, sharing, retention and user choices. Make it available before registration and from settings on both platforms. Maintain version history and communicate material changes. See [privacy-policy.md](privacy-policy.md). |
| PRI-004 | Explain optional sharing, permissions and notifications where users make choices. Separate consent from policy acknowledgement and record and honour consent withdrawal where consent is used. |
| PRI-005 | Protect data in transit, server storage, backups and device storage using appropriate encryption and platform protections. Restrict operational access, protect sessions and keep sensitive data out of diagnostic logs. Final controls depend on the chosen architecture. |
| PRI-006 | Treat blood work results as private health data. Booking permissions, trainer assignments and administrator roles alone grant no access to reports. Verify access for every report and audit access and changes without recording result values in logs. Exclude results from workout sharing, rankings, notifications and offline workout storage. |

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
| DAT-002 | Users can securely request or download an export of their personal data in a commonly usable machine-readable format. Export scope, format and delivery method remain to be defined; other people's data must be protected. |
| DAT-003 | Users can request account deletion from settings and receive an explanation of what is removed, retained and why. Account deletion and membership cancellation must be explained separately. Apply deletion across live records, processors, caches and backup lifecycles as appropriate. |
| DAT-004 | Define retention and deletion schedules by data category, including inactive accounts, logs and backups. Prevent restored backups from reintroducing deleted accounts into active use. |
| DAT-005 | Maintain protected backups and verify recovery. Set backup frequency and acceptable data loss and recovery times before launch. Record and track data requests and sensitive administrative changes without logging unnecessary personal data. |

## Mobile-specific requirements

The mobile app is the initial delivery focus.

| ID | Area | Requirement |
| --- | --- | --- |
| MOB-001 | Mobile experience | Provide the shared functionality through an interface suited to mobile screens and touch interaction on iOS and Android. Minimum operating system versions and supported device sizes are to be decided. |

Mobile-specific details still to define:

- Minimum supported iOS and Android versions and device sizes.
- How the digital membership card or QR code is presented and used during check-in.
- Whether notifications use mobile push notifications and how device permissions are handled.
- Offline storage limits, cache expiry and synchronisation conflict rules for the agreed offline workout features.
- Whether device features or fitness platform integrations are needed.

## Web-specific requirements

The web app is a longer-term delivery goal and will provide an alternative view of the service. Its requirements are expected to be mostly similar to those of the mobile app.

| ID | Area | Requirement |
| --- | --- | --- |
| WEB-001 | Browser access | Provide an alternative way to access the shared functionality through a web browser. Any differences in feature availability must be agreed and documented. |
| WEB-002 | Web experience | Adapt layouts and navigation for browser use, including larger screens and keyboard and mouse interaction. Supported browsers and screen sizes are to be decided. |

Web-specific details still to define:

- Which shared features are included in the first web release.
- Whether mobile browsers are supported alongside desktop browsers.
- How check-in and digital membership cards work in the browser.
- Which notification channels are available on the web.
- Whether staff and admin workflows need additional layouts for larger screens.
- Whether the web app supports offline use, and which features it supports offline.

## Account types

- Customer
- Personal trainer
- Staff member
- Administrator

Whether a user can hold multiple account types, and who can assign or change them, remains to be decided.

## Questions for future discussion

- Which features and data should each account type be able to access or manage?
- How should users register, sign in and recover access to their accounts?
- What workout information should users track, and how should workout plans work?
- How should trainers create, assign and update customer workout plans?
- How should leaderboard rankings and achievements be calculated?
- What profile information should be visible to other users?
- Which preferences and account controls should appear in settings?
- Should membership joining, payments and cancellations be handled within the apps or through an existing service?
- Which services are included in membership or charged separately? Which providers, rooms, capacity limits, waiting lists and cancellation rules apply to each?
- Who supplies, verifies, releases and corrects blood work results? Should the app accept provider uploads, a lab integration or customer uploads, and in what format?
- Who besides the customer needs report access? How long should reports be kept, and how will exports, deletion requests and account closure affect them?
- Does the gym already use membership, payment or access-control systems that need to be integrated?
- What jurisdiction, user age range, legal organisation and privacy contact apply to the service?
- Which data fields are necessary, how long should each category be retained, and which providers and storage regions will be used?
- What performance targets, backup recovery targets and detailed accessibility acceptance criteria should apply?
- Which features belong in the first mobile release, and when should the web app follow?

## Decisions still open

The app-wide areas above are now in scope. Minimum OS versions, exact data fields, retention periods, offline conflict behaviour, recovery targets and release priorities still need decisions. The privacy policy is a working draft and must reflect the actual service before publication.

## Technical decisions deferred

Technology choices are recorded in [technology-planning.md](technology-planning.md). The API will use ASP.NET Core with C# and Duende IdentityServer. Community Edition is the intended licence, subject to eligibility confirmation and production approval; compatible versions remain to be selected. React Native is the proposed mobile frontend; Expo and TypeScript are recommended for evaluation. Account-store implementation, data storage, hosting, build tooling and the web frontend remain open.
