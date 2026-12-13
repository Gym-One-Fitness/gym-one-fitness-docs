# ADR-0003 — Deliver operational web tools alongside mobile

**Accepted** · 13 December 2026

## Context

A mobile booking depends on someone maintaining plans, prices, trainers, availability and capacity. The gym also needs a controlled way to onboard staff and trainers.

## Decision and rationale

Build essential web administration alongside customer mobile features after the shared foundations. Follow with daily staff and trainer tools, then replace the public website, complete the customer portal and expand reporting. See the [six phases](../docs/delivery-plan.md#delivery-phases) and [onboarding workflow](../web-application.md#first-operational-workflow).

## Alternatives and trade-offs

| Option | Benefit | Cost and judgement |
| --- | --- | --- |
| Mobile plus essential administration | Gym staff can operate the pilot through supported tools | Requires two clients early. Limit initial web work to setup, onboarding and operating the pilot. |
| Finish mobile before any web work | Concentrates development on the member experience | Leaves operations dependent on manual intervention or temporary tools. |
| Deliver all portals together | Immediate feature coverage | Defers feedback from real booking and reception workflows until a much larger release. |

## Consequences and review

Prove that an administrator can activate a trainer, publish availability and see a mobile booking without developer intervention. Review the phase boundaries if existing gym systems already cover part of the workflow.
