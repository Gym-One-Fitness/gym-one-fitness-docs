# Foundation screens

See the [v0.1 mobile and web wireframes](wireframes/v0.1/README.md) and [release index](wireframes/README.md).

Proposed internal defaults for [docs #5](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/5). Apply [APP-002 and ACC-001–ACC-004](../requirements.md#accessibility) to the [account journey](../contracts/README.md#foundation-account-read). Brand approval and device checks are outstanding.

## Shared tokens

Use [tokens.json](tokens.json) in both clients at a reviewed docs commit. Map the same names to NativeWind and web styles. Use the platform system font. On mobile use logical units and allow system font scaling. On web convert type and spacing to rem at a base of 16 and use proportional line heights. Allow controls and lines to grow.

| Token | Use |
| --- | --- |
| `heading`, `body`, `label`, `hint` | Screen title, reading text, control names and supplementary help respectively. Keep errors at body size. |
| `space` | Use xs between label and hint, sm between controls, md for screen padding, lg between groups and xl between sections. |
| `targetMin` | Allow at least 48 × 48 logical units on mobile or CSS pixels on web for each interactive target. Keep hit areas separate. |
| `canvas`, `surface` | Screen and raised regions. Follow system appearance by default and allow either theme. |
| `text`, `muted`, `error` | Main text, secondary information and error text on either background. Keep text fully opaque. |
| `action`, `pressed`, `onAction` | Underline links. Use the first two colours as link text or as solid button fills, with onAction for the button label and icon. |
| `border`, `focus` | Outline fields with border. On keyboard focus draw a 3-unit solid focus ring with a 3-unit gap showing the surrounding background. Leave space around controls so the ring is visible. Preserve native assistive focus and forced colours. |

Run `npm test` from the repository root to check 16 pairs per theme. At the initial values, the lowest text ratios are 6.52:1 in light mode and 7.20:1 in dark mode. The lowest border or focus ratios are 4.37:1 and 5.34:1 respectively. The checks require 4.5:1 for text and 3:1 for borders and focus. Check rendered states again after changes to opacity, backgrounds or overlays.

## Behaviour

| State | Visible and spoken behaviour |
| --- | --- |
| Signed out | Show “You’re signed out” and a “Sign in” button. Remove private content from the screen and accessibility tree. Return focus to Sign in after cancellation. |
| Button | Give it a visible verb and matching accessible name. Expose button, busy and disabled states. Prevent repeat activation while a request is pending. Keep the focused control in place. |
| Input | Keep the label above the field. Associate hints and errors with the input. After invalid submission announce the error, focus the first invalid field and keep entered values. Give a correction such as “Enter your email address”. |
| Navigation | Use one screen heading, logical reading order and a named Back action. Mark the current destination with text or shape and selected state. On web add a skip link and move focus to the main heading after navigation. Restore focus to the trigger on return. |
| Loading | Show and announce “Loading your account” once. Use a polite status region on web or an equivalent native announcement. Hide decorative spinners from screen readers and respect reduced motion. |
| Success | Announce “Account loaded” once. Label the fictional identifier “Account ID” and allow it to wrap. Avoid reading it automatically. |
| Sign-in required or denied | For 401, show “Sign in to view your account” and Sign in. For 403, show “You don’t have access to this account” and Sign out. Announce the change once. Never display an earlier account. |
| Connection error and retry | Show and announce “We couldn’t load your account. Check your connection and try again.” Offer “Try again” beside the message. Run one new read on activation. If the action disappears on success, move focus to the result heading. |

## Manual acceptance

Baseline implementations: [mobile controls](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/commit/6ea54e5f5e8c405552291d68eea2085c07f81d7a) and [web portal components](https://github.com/Gym-One-Fitness/gym-one-fitness-web/commit/0b9774175c71e65b94337e676b31e9b11a4a6e17). Compare each client's `src/ui/tokens.json` with [tokens.json](tokens.json) at the agreed revision. Check NativeWind and CSS mappings as well as the files: matching values alone cannot verify the rendered state.

Record the build, device or browser, assistive technology, settings, observed announcements, focus order and defects against the relevant issue. Use [mobile #3](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/3) and [web #3](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/3) for the component context. Label each result **preview** or **authenticated**. The [current builds](../docs/foundation-readiness.md) can demonstrate local interactions. Defer checks that need a real callback, protected response or account switch on the server until the integration exists.

1. At the largest system text size on both phones and at 200% zoom on web, read the full account ID, error and retry action. At 320 CSS pixels wide, check for clipping or horizontal scrolling. Repeat in both themes.
2. With VoiceOver on iOS, swipe through the heading and Sign in. Activate it, cancel, then return. Check the restored focus, name and role. Complete sign-in and verify one loading announcement and one result.
3. With TalkBack on Android, interrupt the account read, find Try again by swiping and activate it twice quickly. Verify one request and an announced outcome. Sign out and check Back cannot reveal the previous account.
4. With keyboard only, use Tab, Shift+Tab, Enter and Space as appropriate. Skip navigation, change portal, trigger validation, retry a failed read and return. Check visible focus at each step, including under sticky navigation. Repeat with a web screen reader and verify names and announcements.
