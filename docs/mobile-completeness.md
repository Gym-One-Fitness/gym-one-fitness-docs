# Mobile app completeness

**Proposed v1.0 acceptance criteria for iOS and Android** · [Requirements](../requirements.md#mobile-specific-requirements) · [Delivery plan](delivery-plan.md) · [Security](../authentication-and-security.md)

A customer should be able to start from a fresh install, complete a gym visit or workout and recover from an interruption without losing saved work or exposing another account. These are planned behaviours for the React Native and Expo app. Keep staff administration on the web.

**Current preview.** [Mobile `dev`](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/tree/dev) simulates sign-in and saves a fictional pending entry in encrypted account-specific storage. The [native restart procedure](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/blob/dev/src/database/README.md#repeat-the-native-checks) covers isolation and key loss. The later [workout and sync scenarios](release-scenarios.md#workouts-and-progress) require a real queue and server implementation.

## First use and everyday navigation · MOB-006

- Let returning users sign in immediately. Let new customers register without buying a membership. Explain verification, offer existing membership linking and let customers skip optional setup and resume later. Keep required agreements separate from tips and preferences.
- Give a verified non-member a useful home screen with the gym’s hours, eligible services and a first workout. Explain how to resolve a pending link without showing a membership card prematurely. For members, make the next booking, QR card and active workout easy to reach.
- Restore the previous list position and filters after viewing a detail. Back navigation must not resubmit a form. Warn before abandoning unsaved changes. Keep an active workout accessible while browsing, including after opening the QR card.
- Distinguish a genuinely empty list from loading, failed, stale or restricted data. Offer a specific next step for each. A timetable failure must leave a saved workout usable. Announce status changes, restore focus and support text scaling, both themes, reduced motion and alternatives to gestures.

## Links, notifications and device choices · MOB-007 and MOB-008

| Situation | Required outcome |
| --- | --- |
| A reminder opens the app from a cold start or while running | Accept only recognised destinations and validated parameters. Recheck the active account and fetch the current authorised record. Show cancellations and expired offers accurately. Opening a link cannot confirm or cancel anything. |
| Sign-in is needed | Retain only a short-lived destination reference. Resume once after successful sign-in and authorisation. Clear it on cancellation, expiry, account change or sign-out. Keep OIDC callbacks separate under AUTH-002. |
| A link is malformed, expired or belongs to another account | Offer a neutral return to Home or the relevant list. Do not disclose the record, accept arbitrary redirects or log raw links. |
| A device permission is needed | Explain the purpose when the customer starts that feature. Respect refusal, offer a manual alternative where possible and link to device settings when appropriate. Recheck after returning. Never require optional access for unrelated tasks. |
| Push is declined, revoked or delayed | Keep the in-app notification centre usable. Preserve read state and deduplicate events. Cancel obsolete reminders when a booking changes. Refresh device registration when the token changes and detach it on sign-out. Keep previews generic. |
| Biometric unlock becomes unavailable | Offer normal sign-in. Require fresh verification for sensitive actions. Conceal private views in the app switcher and recheck the session before revealing them on return. |

Apply the same rules to later calendar, photo, health and wallet journeys as they ship. Keep clinical results out of notifications, analytics, offline workouts and support diagnostics.

## Interrupted workouts and local data · MOB-009 and MOB-010

1. Save each acknowledged set and draft change in encrypted, account-specific storage. If a write fails, say what remains unsaved and allow retry. Reopen the active workout after a call, lock, process exit or restart. Offer resume, finish or confirmed discard.
2. Persist timer state and a deadline. Recalculate remaining time on return, including after a pause. Show completion once even when a background alert could not run. Test time changes and denied notifications.
3. Show the last successful sync and distinguish queued, sending, failed and conflicting entries. Recheck the account and permissions on reconnect. Retry with the original operation key. Preserve both versions of conflicting edits until resolved and explain which values will be retained.
4. Under storage pressure, offer to remove replaceable downloads first. Protect pending entries during cache clearing and app upgrades. If migration fails, preserve the original encrypted data and offer recovery. Never silently reset the database.
5. On voluntary sign-out, offer sync, cancel or explicit discard where work is pending. Follow OFF-004 for clearing account data. Revocation must block access promptly. Never expose or upload another account’s queue. On a replacement device restore confirmed server history and explain that local-only changes may be unavailable. Do not promise recovery after uninstall.

## Service interruptions and support · MOB-011 and MOB-012

| State | Customer experience |
| --- | --- |
| Offline or status unknown | Show when data was last refreshed. Keep permitted offline workouts available. Require current server confirmation for entry, booking, payment and redemption. Offer reception assistance for entry. |
| Partial outage or maintenance | Identify affected functions, show a retry route and display an expected return only when known. Reconcile pending actions before resubmitting. Keep unaffected features available. |
| Update available | Offer a dismissible update and a trusted store destination for the correct platform. Preserve the current task and unsent work. |
| Unsupported build | Explain the affected operation and recovery route. Block incompatible actions, preserve local work and keep help available. If no compatible update exists, provide an alternative contact route. A failed version check alone cannot establish that a build is unsupported. |
| Customer needs help | Make gym contact and support available before sign-in and during outages. Show app version, build, last sync and a safe reference for a failed operation. Let customers preview and choose what to share. Exclude credentials, QR codes, raw links, private records and health details. |

## Release evidence

Run these scenarios on iOS and Android with fictional accounts. Record device, OS, app build, result and any unresolved limitations. Repeat critical paths with VoiceOver or TalkBack, large text and slow or interrupted networks.

| Stage | Evidence |
| --- | --- |
| v0.2–v0.3 | Register without a membership, skip onboarding, return after permission refusal and open a link while signed into a different account. Confirm no disclosure. |
| v0.5–v0.6 | Interrupt a workout mid-set, resume the timer, exhaust storage, retry a failed save and resolve competing edits on two devices. Confirm one upload per change. |
| v0.8–v0.9 | Open the card during a workout, follow a stale reminder after cancellation and retry during a partial outage. Verify one booking and uninterrupted workout access. |
| v1.0 beta | Upgrade an older supported installation with unsent workouts. Simulate failed migration, maintenance, a blocked operation and an unavailable store. Verify recovery and sanitised support details. |

Before release agree minimum OS versions, supported device sizes, performance budgets, lock timing, cache limits, conflict rules per field, version support windows and the owner of maintenance notices. Test release builds on physical devices. Keep wallet delivery in v5.0 and fitness imports in v4.0 under the [roadmap](roadmap.md).
