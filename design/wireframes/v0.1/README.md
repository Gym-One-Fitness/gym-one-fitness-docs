# v0.1 · Foundation wireframes

**Design proposal for internal Test builds** · [Release index](../README.md) · [Foundation epic](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/1) · [Account contract](../../../contracts/README.md#foundation-account-read)

The goal is to verify the same fictional account on iOS, Android and web. These panels describe the intended journey in Test. The [local previews](../../../docs/foundation-readiness.md) currently demonstrate navigation, validation and recovery. Hosted sign-in and portal access checks need the connected clients. The public homepage stays unchanged. Registration, workout tracking and operational dashboards belong to later milestones.

Download [mobile.excalidraw](mobile.excalidraw) or [web.excalidraw](web.excalidraw) and open it in [Excalidraw](https://excalidraw.com/). Each numbered group contains editable text and shapes. The previews below are static.

## Mobile · iOS and Android

![Eight mobile states covering sign-in, loading, account ID, connection failure, session expiry, denial and large text](mobile.png)

- **M01 → M02 → M03 → M04** — Open sign-in in the system browser. M02 illustrates validation on the hosted identity page. Cancel returns focus to Sign in. On success request the account once, announce loading and display the complete ID.
- **M05 → M03** — After a connection failure, Try again starts one request even on repeated taps. Move focus to the result heading.
- **M06 and M07** — A 401 offers sign-in again. A 403 offers sign-out. In both cases remove the earlier account from view and the accessibility tree.
- **M08** — Compare the dark, enlarged result with M04. Keep the full identifier readable. Sign out returns to M01 and Back cannot reveal private content.

## Web · Portal shells

![Twelve web panels including four portal routes, restricted access, retry, narrow navigation, hosted form validation and dark appearance](web.png)

- **W01 → W11 → W02 → W03** — Follow the browser redirect from `/account`. W11 shows the same illustrative hosted form as M02. Keep entered values on validation failure. After sign-in compare the complete ID with M04. W12 shows the dark variant.
- **W04, W05 and W10** — Navigate to `/trainer`, `/staff` and `/admin` with the appropriate test access. Move focus to the destination heading. Back restores the previous navigation control.
- **W06, W07 and W08** — Show denied access, expired credentials and a failed read respectively. W06 shows an unauthorised visit to the same route as W10. The account ID alone cannot grant portal access.
- **W09** — At 320 CSS pixels, stack portal controls. Give unknown routes a way back to the account. Check keyboard focus and the skip link at 200% zoom.

## Review before accepting

The panels illustrate the [shared token and interaction contract](../../README.md#behaviour). Use those state names, roles, focus expectations and announcements as the acceptance wording; the board labels M01–M08 and W01–W12 identify the corresponding examples. The static PNG previews and some board labels retain the older word “staging”; the agreed environment name is Foundation Test. The previews are illustrative rather than screenshot baselines or evidence of an accessible result.

Use the [shared accessibility checks](../../README.md#manual-acceptance) with [mobile #3](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/3) and [web #3](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/3). The provisional mark, hosted form and layout illustrate interaction intent. Verify screen reader announcements, focus, text scaling, browser returns and session clearing in the running clients.
