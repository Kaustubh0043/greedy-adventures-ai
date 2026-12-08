# Site replication verification — 2026-12-08

## Scope

Reconstructed homepage, global header/footer, callback modal, concierge panel,
auth landing pages, account/bookings states, and policy pages. The production
build was checked at 1440px, 1920px and 390px.

## Commands and results

| Command | Result |
| --- | --- |
| `npm run typecheck` | Exit 0, no diagnostics (`typecheck.txt`). |
| `npm run lint` | Exit 0, no warnings or errors (`lint.txt`). |
| `npm test` | 25 passed, 0 failed (`unit-tests.txt`). |
| `npm run build` | Exit 0, 18 routes, proxy compiled (`production-build.txt`). |
| `node tests/browser.mjs` | Passed at 1440px and 390px (`browser-checks.txt`). |

The browser run uses the production server on `127.0.0.1:3034`. It covers:

- Hero render, image decode, horizontal overflow, destination/package/course
  counts.
- Concierge comparison table, review gate (no write before confirmation),
  mocked storage failure, fallback answer and human-callback entry point,
  playable film, minimize/reopen state, retry on failure, Escape close.
- Callback focus on open, demo-only disclosure, country selector, phone
  validation, mocked save failure, Escape close.
- Mobile menu open/close at 390px.
- Unconfigured callback API returning `503` with the documented demo-database
  message.
- `/privacy`, `/terms`, `/cancellations`, `/sign-in`, `/sign-up`,
  `/forgot-password`, `/reset-password`, `/account`, `/bookings` status and
  headings.
- Disabled auth submit and the visible unconfigured-Auth notice.

`/api/chat`, `/api/booking` and `/api/callback` responses were intercepted or
left unconfigured in these checks. They are not live-integration passes.

## Fixes made during verification

- Minimize no longer resets the concierge thread; the played film and earlier
  turns survive reopening. New conversation still clears state.
- The callback phone input now has an explicit `htmlFor`/`id` label. The old
  wrapping label associated with the country `<select>` first, leaving the
  phone input unlabeled.
- Country flags use the downloaded SVGs for India, Thailand, UAE, Nepal,
  Indonesia and Russia instead of platform-dependent flag emoji. Other
  countries fall back to their two-letter code.
- Added `app/icon.png` using the official brand image, removing the
  `favicon.ico` 404 from the console.

## Visual comparison

`official-1440.png` / `official-390.png` were captured from the live site for
side-by-side review. Computed type, spacing and section order match at the
checked widths. The deliberate differences are:

- No cookie or analytics banner, because this build does not load tracking.
- A second floating "Ask us anything" control opens the concierge. The official
  page exposes its "Ask us anything" button inside the finale section.
- The callback modal carries an explicit demo-only disclosure.

## Not verified in this pass

This pass ran without service credentials, so it did not include live auth,
Google OAuth, Gemini, database writes or a deployment. Those were checked
separately after the project was configured; see
[2026-12-08-live-services.md](2026-12-08-live-services.md).

Still not verified after the live pass:

- SMTP delivery, email confirmation and password-reset email delivery: no custom
  domain was available, so confirmation was disabled during this pass. It was
  re-enabled afterwards; see
  [2026-12-08-live-services.md](2026-12-08-live-services.md) for the resulting
  built-in-mailer limits.
- A custom domain and Resend domain verification.
- Live availability, payments or operator confirmations; these are explicitly
  out of scope and no integration claims are made.
- Google-only sign-in. Both email/password and Google remain available.
