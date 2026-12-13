# ADR-0008 — Present a mobile QR membership card to a gym scanner

**Accepted** · 13 December 2026

## Context

Members currently present a QR code on their phone to a scanner at the gym. Keep this familiar workflow across iOS and Android (REQ-011 and MOB-005).

## Decision and rationale

Display the member’s QR card in the mobile app. Integrate gym scanners through an adapter. The Access Control module checks current eligibility and location, records attendance once and returns a check-in result. Reception can assist through the staff portal (WEB-006).

## Alternatives and trade-offs

| Approach | Benefit | Cost and judgement |
| --- | --- | --- |
| Member presents the code | Preserves the existing arrival routine | Requires testing the scanner and its integration options. |
| Member scans a posted code | Could reduce scanner hardware needs | Changes the arrival routine and requires phone camera access. |
| Staff check everyone in | Supports customers without a working phone | Keep as a fallback because routine entry would depend on reception availability. |

## Consequences

Confirm scanner model, interface and reuse options. Define code expiry, renewal, revocation and outage procedures before rollout. Test [check-in outcomes](../contracts/README.md#entry-and-recurring-payments) on both platforms with reception staff. Verify wallet compatibility separately.

## Review triggers

Revisit the adapter or hardware choice if the installed scanner cannot support the agreed workflow or accessibility requirements.
