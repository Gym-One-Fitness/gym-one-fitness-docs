# Foundation screens

See the [v0.1 mobile and web wireframes](wireframes/v0.1/README.md) and [release index](wireframes/README.md).

This is the proposed internal Foundation contract for [docs #5](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/5). Apply [APP-002 and ACC-001–ACC-004](../requirements.md#accessibility) to the [account journey](../contracts/README.md#foundation-account-read). Brand approval, rendered-state checks and device or assistive-technology observations remain outstanding until recorded on the ticket.

## Status and approval

- **Approval:** the current tokens and conventions are an internal proposal, not gym brand approval. The project owner must explicitly approve a full docs commit before docs #5 closes. Automated contrast and component checks do not establish owner approval or actual assistive-technology results.
- **Candidate snapshot:** [tokens.json](tokens.json) was added in docs [`31cb5e5`](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/commit/31cb5e564b4bfdbe14a9c793c972be0749be9b82) and remains byte-identical at implementation base [`4755034`](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/commit/4755034978c7ea1e1902423bccb4a92d869351ab). Its Git blob is `ebc0409dfa17725abbb1938fe3f0678eb1b30063` and its SHA256 content hash is `483c4b305e9c4caf6c63eeba714a10f53817ce0e06b6cec25b6e74c52ad332ed` (recorded by the automated snapshot check). **No owner-approved docs commit is recorded yet.**
- **Client copies observed on 27 December 2026:**

| Client | Snapshot and mapping | Observed `dev` revision | Docs source | Status |
| --- | --- | --- | --- | --- |
| Mobile | [`src/ui/tokens.json`](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/blob/9199dbd126e1ecb85ab9fe77dfb1c7b7d8b42da7/src/ui/tokens.json), [`src/ui/theme.ts`](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/blob/9199dbd126e1ecb85ab9fe77dfb1c7b7d8b42da7/src/ui/theme.ts), [`tailwind.config.js`](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/blob/9199dbd126e1ecb85ab9fe77dfb1c7b7d8b42da7/tailwind.config.js) | `9199dbd` (controls mapping introduced at `6ea54e5`) | Candidate `31cb5e5` | Bytes match the candidate snapshot; mapped to NativeWind; approval and manual evidence pending |
| Web | [`src/ui/tokens.json`](https://github.com/Gym-One-Fitness/gym-one-fitness-web/blob/3694ad44d4f8f870abf9d63a58f3d3b106979f87/src/ui/tokens.json), [`src/app/globals.css`](https://github.com/Gym-One-Fitness/gym-one-fitness-web/blob/3694ad44d4f8f870abf9d63a58f3d3b106979f87/src/app/globals.css) | `3694ad4` (token mapping introduced at `0b97741`) | Candidate `31cb5e5` | Bytes match the candidate snapshot; mapped to CSS variables; approval and manual evidence pending |

Do not replace a client token copy inside a docs-only change. If the owner approves changes to values or names, coordinate the corresponding client change, mapping update, regression checks and separate client evidence under the owning tickets. Until then, each client keeps the last reviewed snapshot recorded for it.

## Token snapshots

From the docs repository root, after the client checkouts are available as siblings, compare both copies byte-for-byte with `design/tokens.json`:

```sh
node scripts/check-token-snapshots.mjs ../gym-one-fitness-mobile ../gym-one-fitness-web
```

The checker prints the source SHA256 for each matching copy and fails with the differing or missing path for `src/ui/tokens.json`. It proves snapshot identity only; it does not prove that NativeWind or CSS maps every token or that rendered states are accessible.

Adopt a new snapshot only on the relevant client issue branch:

1. Record the owner-approved 40-character docs commit on docs #5 and replace the candidate in the table above when the docs change integrates.
2. On the client branch, copy that exact file from the approved docs commit, for example `git -C ../gym-one-fitness-docs show <approved-docs-sha>:design/tokens.json > src/ui/tokens.json` from the mobile or web repository root.
3. Update that client's token-to-theme mapping and component checks if names or structure changed. Run the snapshot checker and the client checks below. Record the approved docs commit, client revision, content hash and observed results in that client's ticket/PR.
4. If a client has not adopted the approved revision, report it as drift with both revisions; do not silently update its copy from docs.

Client checks that exercise their current mapping include `npm run check` in mobile, `npm test -- tests/unit/tokens.test.ts` plus the component and Playwright checks in web, and the commands in [foundation readiness](../docs/foundation-readiness.md#local-setup-and-checks). These checks are component evidence, not screen-reader or physical-device evidence.

## Shared tokens

Use [tokens.json](tokens.json) in both clients at a reviewed docs commit. The file is the canonical token-name and value contract. Use the platform system font. On mobile use logical units and allow system font scaling. On web convert type and spacing to rem at a base of 16 and use proportional line heights. Allow controls and lines to grow.

| Group | Canonical values | Mobile mapping | Web mapping |
| --- | --- | --- | --- |
| `type` | `heading` 28/36/700, `body` 16/24/400, `label` 16/24/600, `hint` 14/20/400 (`size`/`lineHeight`/`weight`) | `text-heading`, `text-body`, `text-label`, `text-hint` from `tailwind.config.js`; respect system font scaling | `.type-heading`, `.type-body`, `.type-label`, `.type-hint` and matching `--type-*` variables in `globals.css` |
| `space` | `xs` 4, `sm` 8, `md` 16, `lg` 24, `xl` 32 | Spacing scale in logical units through NativeWind | `--space-xs` `0.25rem` through `--space-xl` `2rem` at 16px root |
| `targetMin` | 48 | `min-h-target` and `min-w-target` in logical units; keep separate hit areas | `.min-target` and `--target-min: 48px`; keep separate hit areas |
| `focus` | `width` 3, `offset` 3 | Solid outline on the focused control using the active theme `focus` colour | 3px solid `outline` with 3px offset on focus-visible; preserve the forced-colours system colour |
| `themes` | `light` and `dark` with the same ten colour roles | `useColorScheme` follows the system by default; preview allows an explicit choice for testing | `prefers-color-scheme` supplies the default; theme roles map to CSS custom properties |

The appearance is system-following by default and must allow both light and dark to be exercised. Never rely on colour alone: keep visible text, shape, state or an icon, and keep gradient or overlay changes inside the contrast review. Mapping camelCase mobile names to kebab-case web names is intentional: mobile `onAction` becomes `--on-action`; the other colour names keep the same stem.

| Token | Use |
| --- | --- |
| `heading`, `body`, `label`, `hint` | Screen title, reading text, control names and supplementary help respectively. Keep errors at body size. |
| `space` | Use xs between label and hint, sm between controls, md for screen padding, lg between groups and xl between sections. |
| `targetMin` | Allow at least 48 × 48 logical units on mobile or CSS pixels on web for each interactive target. Keep hit areas separate. |
| `canvas`, `surface` | Screen and raised regions. Follow system appearance by default and allow either theme. |
| `text`, `muted`, `error` | Main text, secondary information and error text on either background. Keep informational text fully opaque. |
| `action`, `pressed`, `onAction` | Underline links. Use the first two colours as link text or as solid button fills, with onAction for the button label and icon. |
| `border`, `focus` | Outline fields with border. On keyboard focus draw a 3-unit solid focus ring with a 3-unit gap showing the surrounding background. Leave space around controls so the ring is visible. Preserve native assistive focus and forced colours. |

Run `npm test` from the docs repository root. The contrast check asserts **16 pairs per theme**: text, muted, action, pressed and error on both `canvas` and `surface`; `focus` and `border` on both; and `onAction` on `action` and `pressed`. Text pairs require at least 4.5:1; border and focus pairs require at least 3:1. At the current values, the lowest text ratios are 6.52:1 in light mode and 7.20:1 in dark mode. The lowest border or focus ratios are 4.37:1 and 5.34:1 respectively. These checks cover opaque token pairs only. Recheck rendered overlays, sticky regions, pressed/disabled treatments, opacity changes and anti-aliased text in both themes; a token pass is not rendered-state approval. Do not lower informative text with opacity to indicate disabled or busy state; use state cues that keep required text readable.

## Behaviour

Use the same state names in both clients. Roles below describe the semantic outcome; use the platform-native control, role or live-region mechanism that exposes it.

| State | Visible and spoken behaviour | Name, role and announcement | Focus and transition |
| --- | --- | --- | --- |
| Signed out | Show “You’re signed out” and a “Sign in” action. Remove private content from the screen and accessibility tree. | Visible title exposed as a heading or an equivalent announced status; Sign in is a named button or navigation link. Announce the signed-out state once when it replaces private content. | After cancellation return focus to Sign in. After sign-out place focus on the signed-out heading or Sign in. |
| Button | Give it a visible verb and matching accessible name. Expose button, busy and disabled states. Prevent repeat activation while a request is pending, including on rapid taps, Enter or Space. | Role button; accessible name equals the visible label. Busy and disabled are separate states; a spinner or icon is hidden from assistive technology. Keep the label stable while busy and avoid repeated announcements. | Keep the focused control in place while busy. Use native disabled only for explicit disabling; busy keeps it perceivable and focusable. Do not signal state by colour alone. |
| Input | Keep the label above the field. Associate hints and errors with the input. After invalid submission announce the error, focus the first invalid field and keep entered values. Give a correction such as “Enter your email address”. | Role textbox with the visible label as its accessible name. Hint and error describe the field; expose the error and invalid state. An error announcement occurs once per change, not on every render. | Focus the first invalid field; never replace the entered value or use a placeholder as the label. Preserve values when submission fails. |
| Navigation | Use one screen heading, logical reading order and a named Back action. Mark the current destination with text or shape and selected state. On web add a skip link and move focus to the main heading after navigation. Restore focus to the trigger on return. | Named navigation landmark on web, links and current destination state; one heading for the destination. Do not announce a destination twice. | Skip link is first in keyboard order. Destination heading receives programmatic focus after route change. Back restores the originating navigation control. |
| Loading | Show and announce “Loading your account” once. Hide decorative spinners from screen readers and respect reduced motion. Do not keep an earlier account visible while loading a new one. | Polite status region on web or equivalent native announcement; heading and status state exposed once. | Do not move focus away from the initiating control merely to announce loading. Keep focus predictable and cancel stale requests. |
| Busy request | Keep the affected control and its label in place with a non-colour busy cue. Block repeated submission or retry while one request is pending. Do not repeatedly announce loading on every render. | Busy state on the control or status; accessible name stays stable. Loading copy is supplementary, not the only name. | Preserve focus until the request completes. Move focus only once to the announced result if the initiating control disappears. |
| Success | Announce “Account loaded” once. Label the fictional identifier “Account ID” and allow it to wrap. Avoid reading it automatically. | Result heading or polite status announces once; Account ID is associated with the value. The identifier is not a button or secret input. | Keep focus reachable on the result heading or status when retry disappears. Never announce the opaque ID repeatedly on refresh. |
| Sign-in required (401) | Show “Sign in to view your account” and Sign in. Remove the earlier account from view and accessibility tree. | Announce the state change once; actionable control is a named Sign in button. | Focus the message heading or the Sign in action. Back or a late response must not restore private content. |
| Access denied (403) | Show “You don’t have access to this account” and Sign out. Do not reveal whether a role, mapping or policy rule failed. | Announce the refusal once; action is a named Sign out button. | Focus the refusal heading or action. Remove cached account details and never expose the previous identifier. |
| Connection error and retry | Show and announce “We couldn’t load your account. Check your connection and try again.” Offer “Try again” beside the message. Run one new read on activation. | Alert or assertive announcement where supported, with a named Try again button. Announce the eventual outcome once. | Repeated activation while busy runs no second request. If the action disappears on success, move focus to the result heading. |
| Sign-out or account switch | Clear private content from the screen, accessibility tree, query cache and transient state. Preserve pending offline work according to the owning client ticket. | Announce the new signed-out or destination state once. Do not read the old account ID during teardown. | Put focus on a safe heading or control. Browser Back, native Back, relaunch or a late response cannot restore the former account. |

Respect reduced-motion preferences for spinners, transitions and status animation. Keep native accessibility focus, platform text scaling and forced-colours behaviour. A client may add gestures or shortcuts only when it also provides a visible equivalent action available to keyboard, switch and screen-reader users.

## Automated checks

Run these from the docs repository root with a Node.js version allowed by `package.json` (`^22.19.0 || ^24 || >=26`):

```sh
npm ci --ignore-scripts
npm test
node scripts/check-token-snapshots.mjs ../gym-one-fitness-mobile ../gym-one-fitness-web
```

- `tests/tokens.test.mjs` fixes the token groups, type styles, spacing, target, focus values, theme roles and exact snapshot-checker behaviour.
- `tests/contrast.test.mjs` checks the 16 opaque colour pairs per theme and has 3:1 floor for border/focus and 4.5:1 for text.
- `tests/docs.test.mjs` checks local links, anchors and requirement IDs; the remaining tests validate account examples, audit records and publication guidance.
- Client unit and browser checks exercise roles, names, focus movement, target sizes, validation, announcements and stale-response clearing using simulated or browser automation. They cannot prove spoken output, physical-device rendering or full browser zoom.

## Client coverage handoff

| Area | Owning ticket | Coverage and remaining work |
| --- | --- | --- |
| Mobile preview controls, focus rings, validation and account states | [Mobile #3](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/3) | Shared controls and tests exist for the local preview and provide a starting point, not full contract evidence. Manual VoiceOver/TalkBack speech and physical-device observations remain separate. |
| Mobile sign-in callbacks, coordinated refresh, secure credentials and integrated account/session states | [Mobile #5](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/5) | Owns the native OIDC/client integration and its device scenarios. **Existing divergence:** at `9199dbd`, `src/ui/Button.tsx` maps `busy` into `disabled`/`accessibilityState.disabled` and `tests/controls.test.tsx` asserts that behaviour, whereas this contract requires busy to stay focusable and separate from explicit disabled. Align the control, tests and manual evidence here rather than treating the 3/3 passing controls test as contract completion. |
| Mobile internal iOS/Android builds and installation checks | [Mobile #6](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/6) | Owns CI, protected signing/distribution and build-level installation checks. An image build or Jest run is not a device result. |
| Web portal controls, keyboard walkthrough and narrow reflow | [Web #3](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/3) | Shared controls, skip link, focus restoration, validation and Playwright checks cover the local preview and portal shells. |
| Web OIDC boundary, encrypted server session and generated account client | [Web #4](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/4) | Owns real-mode loading, sign-in, denial, retry, sign-out and stale-response checks. **Existing divergences:** at `3694ad4`, the signed-out panel renders its title as a status paragraph rather than a heading, and `Button`/`TextField` use `opacity-60` for disabled or busy treatments. Resolve the semantics and verify rendered contrast and announcements here. A named Sign in navigation link is acceptable for the sign-in action. Live Test and manual zoom/screen-reader outcomes are recorded separately. |
| Hosted verification and Test deployment | [Web #5](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/5) and [API #11](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/11) | Supply hosted application checks, service origins and registration; they are not prerequisites for local component tests or this contract review. |
| Cross-client manual acceptance and owner approval | [Docs #5](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/5) with the client owners above | Record actual device/browser/assistive-technology observations and the owner decision. Automated contrast, component and snapshot checks cannot close these gaps. |

## Manual acceptance

Starting implementations for manual comparison: [mobile controls](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/commit/6ea54e5f5e8c405552291d68eea2085c07f81d7a) and [web portal components](https://github.com/Gym-One-Fitness/gym-one-fitness-web/commit/0b9774175c71e65b94337e676b31e9b11a4a6e17). These are baselines, not proof of contract completion; resolve the client divergences recorded in the [coverage handoff](#client-coverage-handoff) while completing the manual evidence. Record the actual build, device or browser, assistive technology, settings, observed announcements, focus order and defects against the relevant issue. Use [mobile #3](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/3) and [web #3](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/3) for component context, and the owning integration tickets for authenticated or device paths. Label each result **preview** or **authenticated**. The [current builds](../docs/foundation-readiness.md) can demonstrate local interactions. Defer checks that need a real callback, protected response or account switch on the server until the integration exists.

1. At the largest system text size on both phones and at 200% zoom on web, read the full account ID, error and retry action. At 320 CSS pixels wide, check for clipping or horizontal scrolling. Repeat in both themes, including busy, pressed and disabled treatments and any overlay or sticky surface.
2. With VoiceOver on iOS, swipe through the heading and Sign in. Activate it, cancel, then return. Check the restored focus, name and role. Complete sign-in and verify one loading announcement and one result. Check busy and denial announcements without repeating the previous account.
3. With TalkBack on Android, interrupt the account read, find Try again by swiping and activate it twice quickly. Verify one request and an announced outcome. Sign out and check Back cannot reveal the previous account.
4. With keyboard only, use Tab, Shift+Tab, Enter and Space as appropriate. Skip navigation, change portal, trigger validation, retry a failed read and return. Check visible focus at each step, including under sticky navigation. Repeat with a web screen reader and verify names and announcements.
5. Review the screen and accessibility tree during sign-out and account switch, including a late response from the previous request. Confirm private content is gone before the next state is announced, and record any remaining observation as outstanding rather than inferred from automated tests.

Record manual observations in a table with the build or browser, OS, settings, exact step and expected contract outcome, actual announcement or visual result, status (passed, failed or blocked) and a follow-up link. For example: `AC2 | iOS <version> / iPhone simulator build <id> | VoiceOver, largest text, dark | cancel sign-in | focus returns to Sign in | observed ... | passed/failed | follow-up`. Include the owner approval decision and date on docs #5 before closing; manual checks are not a substitute for that approval.
