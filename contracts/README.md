# Shared API contracts

This directory is the home for the versioned contract used by the web app, mobile app and [ASP.NET Core API](https://github.com/Gym-One-Fitness/gym-one-fitness-api). Use REST and JSON under `/api/v1` with OpenAPI and generated TypeScript clients. Follow the [HTTP conventions](https://github.com/Gym-One-Fitness/gym-one-fitness-api/blob/main/docs/http.md) for Problem Details, stable error codes and idempotency keys. Define endpoint names, retry windows and request and response schemas once the booking rules are agreed.

## Foundation account read

[OpenAPI 1.0.0](v1/openapi.json) is the approved minimal v0.1 Foundation contract for [docs #4](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/4). The project owner approved the contract-first split and this response on 24 December 2026. This docs repository is canonical and publishes the pinned revision. [API #8](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/8) owns runtime proof of the endpoint, headers and compatibility with pinned clients; [mobile #5](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/5) and [web #4](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/4) own generated clients and pinning. No endpoint is implemented, deployed or verified at runtime by this document.

### Approval and handoff

- The approved contract is `contracts/v1/openapi.json` at the full 40-character docs commit recorded on docs #4 after integration. Clients pin that commit in `openapi.rev` and extract the snapshot; do not pin a moving branch name.
- API #8 must emit and conform to this revision, exercise 401 and 403 responses, and record the running endpoint and pinned-client compatibility evidence. Docs #4 does not claim that runtime endpoint evidence.
- Mobile #5 and Web #4 generate clients from the extracted snapshot, keep access tokens out of web client bundles, and test their generated clients against the pinned contract. They link their own evidence on their tickets and coordinate with API #8 through the recorded revision.

Call `GET /api/v1/account` (`getCurrentAccount`) with a gym API bearer access token. The server validates the token under [AUTH-003](../authentication-and-security.md#architecture), resolves the issuer and subject to one [gym user](../database/schemas/users.md) and checks current permission under AUTH-018. A caller cannot select another account. Membership, staff privileges and profile completion play no part in identifying the caller.

| Result | Server response | Client action |
| --- | --- | --- |
| 200 | Only `accountId`, the stable UUID of the gym user. Use the success example as the fictional seed ID. | Compare the whole opaque string on iOS, Android and web in the same environment. Never derive permissions from it. |
| 401 | Missing, expired or invalid token. Return `AUTHENTICATION_REQUIRED` and a Bearer challenge. | Clear the private view and offer sign-in. |
| 403 | The identity is valid but permission or the active mapping is missing. Return `ACCOUNT_ACCESS_DENIED` without revealing why. | Clear the private view, explain the refusal and allow sign-out. Avoid automatic sign-in loops. |

Return `Cache-Control: no-store` for all three responses. Keep in-memory state separate by environment and session. Cancel stale reads and clear private state on sign-out or account change. Never return issuer, subject, contact details, roles, membership or health data. Failures use RFC 9457 Problem Details. Map the stable code to local copy and offer the opaque `traceId` for support. Keep credentials, exception details and personal data out of errors and logs.

### Pin and verify a revision

1. In this repository run `npm ci --ignore-scripts` and `npm test` with Node 22.19 or later in the 22.x line. The tests validate OpenAPI, examples and rejected payloads. Record the reviewed 40-character commit from `git rev-parse HEAD`.
2. In each client repository save that same commit in `openapi.rev`. With the matching commit available in the adjacent docs checkout, extract the file using the commands below. Commit the revision, contract snapshot, generator configuration, dependency lock and generated output together.

```sh
revision=$(cat openapi.rev)
git -C ../gym-one-fitness-docs show "${revision}:contracts/v1/openapi.json" > openapi.json.tmp &&
  mv openapi.json.tmp openapi.json
```

3. For [Expo](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/5), generate React Query hooks with Fetch. Supply the configured API origin and access token at request time. Override URL-only query keys to isolate sessions. [Next.js](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/4) can generate a Fetch client for the server using the same input. Keep credentials out of client bundles. Handle HTTP status explicitly before rendering either result.
4. In client CI regenerate from the pinned snapshot, fail on differences and type-check. In API CI compare the emitted schema and actual responses against each supported pin. Exercise old generated clients against the candidate API, including 401 and 403. Check required fields, types, permissions, codes, media types and headers. Preserve v1 for installed clients. Introduce a new major route for breaking changes under [ADR-0013](../architecture-decisions/0013-http-contract.md).

## Planned booking operations

| First interaction | Behaviour to specify |
| --- | --- |
| Read the timetable and a session | Time range, session status, venue time, and availability shown to members. |
| Create a booking | Eligibility, full or cancelled sessions, duplicate requests, and the confirmed booking returned by the server. |
| Read and cancel a member’s booking | Booking ownership, cancellation cutoff, and the state returned after cancellation. |
| Publish or cancel a session and view a roster | Staff permissions, existing bookings, and the information staff can see. |

## Planned booking and facility changes

Follow the [booking and operations rules](../docs/booking-and-operations.md). Return the policy version, venue time zone, effective deadlines, availability and permitted actions. Keep visit, booking, attendance and financial outcomes separate. Use stable occurrence IDs, revision checks and replay keys for moves, offers and bulk actions. Report per-item outcomes and return a safe conflict on stale requests. Keep incident details out of customer responses. Older clients must refresh uncertain states. Preserve the Foundation account contract.

## Security acceptance for upcoming contracts

The [web backend](../architecture-decisions/0016-browser-sessions.md) calls the same bearer-token API as mobile. The browser uses its own protected session with Next.js. Preserve the Foundation account response, including its minimal success body. The following checks apply as operations are added.

- Map each protected operation to the [permission catalogue](../permissions.md) and document permitted fields, scoped grants and denial cases. Test personal and workforce contexts separately. Keep the Foundation account response free of grant lists.
- Enforce [named permissions](../architecture-decisions/0017-permissions.md) and current record access server-side. Account identifiers, client context, earlier successful responses and operation keys never establish permission.
- Define examples for lost access during a request, expired proof, withdrawn grants, repeated claims, concurrent last-administrator changes and a revoked invitation. Reject unauthorised retries before returning prior results.
- Require a reason and preserve the actor for assisted check-in, attendance correction, refunds, overrides and adjustments. Validate limits and idempotency. Keep capacity and balance constraints intact.
- Define pending, rejected, expired and revoked states for protected files and exports. Recheck the caller at delivery. No private payload or link belongs in errors, audit records or appointment responses.
- Test older installed clients against added errors and permission changes. Document minimum supported versions, deprecation notice and safe update paths. Preserve pending workouts during upgrades and require reauthorisation before sync.

## Proposed mobile recovery behaviour

For [mobile continuity](../docs/mobile-completeness.md), distinguish temporary service unavailability, unsupported operations and optional updates. Specify affected capabilities, platform and build range, retry guidance and a safe support reference. Failure to fetch policy leaves compatibility unknown. Preserve installed clients and the Foundation account response. Client build metadata cannot grant access. Validate current ownership on every linked record and reconcile uncertain mutations by their existing operation key. Keep update destinations restricted to trusted stores.

## Web administration and mobile compatibility

For [WEB-006 through WEB-009](../requirements.md#web-specific-requirements), specify the following operations before implementation.

- Restrict staff and trainer invitations, reissues, revocations and role grants to administrators. Enforce fresh authentication for privilege changes, verified recipient identity and MFA before activation. Define results for expired, revoked, replaced, already accepted and mismatched invitations. Retrying acceptance must never duplicate a grant.
- Publish service capacity and trainer availability through the same records used for mobile booking. Reflect a confirmed mobile booking on the web roster. A cancellation must update both clients.
- Check location and eligibility on manual check-in, record the acting staff member and prevent duplicate attendance on retries. Return only fields needed for reception.
- Preserve contracts used by installed mobile versions. Test an older supported client against new web-originated records before release.

## Planned membership operations

Follow the [membership rules](../docs/membership-management.md). For v0.8 return a neutral review status for conflicting claims. For v3.0 expose current status, scheduled changes, effective dates, permitted actions and eligibility separately from private balances. Bind confirmations to the quote, record revision and agreement version. Apply retries once and require a fresh preview on conflict. Older clients must treat unfamiliar states as unconfirmed and request server eligibility. The Foundation account response stays unchanged.

## Entry and recurring payments

- **REQ-011 and MOB-005.** Define the mobile card response, renewal and scanner submission. Return confirmed, expired, ineligible or unavailable outcomes. Displaying a code alone never confirms attendance. Test repeated scans, staff fallback after an uncertain result and a membership suspended since card issue. Count one visit across both channels.
- **REQ-064, REQ-065 and DAT-007.** Verify GoCardless events before applying them. Deduplicate by event ID and reconcile late or conflicting updates against provider records. Test a delayed payment confirmation across the [billing handover](../docs/migration.md#billing-handover). Both clients must show the same payment status without generating another charge.

## Proposed finance operations

For [payment recovery and reconciliation](../docs/payment-and-finance.md) expose the outstanding amount, currency, safe status, next action and retry time separately from provider details. Require operation keys for attempts, refunds and adjustments. Return the existing outcome on identical replay and reject conflicting reuse. Include document references with fresh access checks. Keep unfamiliar states pending on older clients. Restrict dispute evidence, settlement reports and exports to authorised web workflows. The Foundation account contract stays unchanged.

## Additional services and blood work

Use the [shared requirements](../requirements.md) (REQ-010, REQ-018 and REQ-019) to extend the booking contract.

- Return service details and available slots from the catalogue. Check provider and resource conflicts across services even when two bookings have different start times.
- Keep report contents and download links out of booking responses and rosters. Verify the customer and appointment match before attaching results. Define who can submit, correct and release reports once the source is agreed.
- Test that customers can retrieve only their own released reports. Include two appointments for the same customer, a report awaiting release and a staff member who can manage the appointment but cannot read the report.

Cover the normal response and failure cases in the first version. Include examples for an ineligible member, the final available space, a repeated request, and a session cancellation.
