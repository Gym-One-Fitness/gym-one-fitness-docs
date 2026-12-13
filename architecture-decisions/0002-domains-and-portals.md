# ADR-0002 — Public domain and portal boundaries

**Accepted** · 13 December 2026

## Context

Visitors should recognise the gym’s existing address. Customers, trainers and staff need different navigation while sharing identity and business records.

## Decision and rationale

Run one Next.js application on `gymonefitness.co.uk`. Use `/` for the replacement public site and `/account`, `/trainer`, `/staff` and `/admin` for the four portals. Use `auth.gymonefitness.co.uk` for sign-in and `api.gymonefitness.co.uk` for the shared API. This keeps common navigation, content and accessibility work together. The hostnames describe public interfaces. Hosting and deployment topology remain open.

## Alternatives and trade-offs

| Option | Benefit | Cost and judgement |
| --- | --- | --- |
| One web application with portal paths | Shared layouts, sign-in integration and releases | A regression can affect multiple audiences. Test access and caching across every portal. |
| Separate portal subdomains and apps | Independent releases and stronger browser isolation | More deployments, redirects and duplicated navigation than current operations warrant. |
| Keep the existing site permanently and add an authenticated app | Smaller initial migration | Two content workflows and a fragmented joining journey conflict with the agreed public replacement. |

## Consequences and review

The [delivery order](../docs/delivery-plan.md#delivery-phases) opens admin routes before the homepage changes. Plan how to serve early routes, their assets and sign-in callbacks alongside the current site. Confirm control of DNS, certificates, routing and redirects before cutover. Do not expose private responses through public caches. Enforce access at the API even for direct requests. Revisit isolation if administrative security or release needs diverge.
