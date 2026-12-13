# ADR-0001 — Dedicated Next.js web application

**Accepted** · 13 December 2026

## Context

The [web requirements](../requirements.md#web-specific-requirements) combine discoverable public pages with dense rosters, calendars, programme editors and dashboards. The mobile app prioritises touch, device features and offline workout logging.

## Decision and rationale

Use Next.js App Router, React and TypeScript in `gym-one-fitness-web`. Use browser-native controls and layouts for accessible desktop workflows. Keep Expo and React Native in the mobile repository. Share the API contract, generated clients, portable validation schemas, domain logic and design tokens where practical. The API remains the authority for permissions, bookings and billing.

## Alternatives and trade-offs

| Option | Benefit | Cost and judgement |
| --- | --- | --- |
| Next.js with dedicated web screens | Public rendering and role-specific layouts in one project | Separate screen implementations and browser testing are worthwhile for the different workflows. |
| Expo web with React Native for Web | Greater reuse of mobile screens and components | Staff tables, keyboard editing and public content would still need browser-specific design. Reuse is strongest where the workflows already match. |
| Client-rendered React portal and separate public site | Straightforward portal deployment and independent content releases | Splits public navigation, content ownership and design work across sites. |

## Consequences and review

Maintain the [web toolchain](../technology-planning.md#web-frontend) and test keyboard and screen-reader access separately from mobile. Check the mobile and web clients against compatible API versions. Revisit sharing if maintaining equivalent workflows in both clients becomes a substantial cost.
