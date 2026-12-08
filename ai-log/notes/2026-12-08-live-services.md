# Live services verification — 2026-12-08

This note records checks made after the build was connected to a real Supabase
project, a Google OAuth client and a Gemini key, and deployed to Vercel. It is
separate from `2026-12-08-verification.md`, which covers the earlier unconfigured
visual and browser pass.

## Environment

- Supabase project ref: `xeycenrifisdwhpyelwd`
- Deployment: <https://greedy-adventures-ai-ashen.vercel.app/>
- Local server used for auth checks: `http://localhost:3000` (production build)
- Database password and personal access tokens were not used. Migrations were
  run through the Supabase SQL editor.

## Migrations and schema

Both `001_requests.sql` and `002_accounts_callbacks.sql` were applied, then
verified with PostgREST:

| Check | Result |
| --- | --- |
| `GET /rest/v1/booking_requests?select=id` | `200`, empty array |
| `GET /rest/v1/booking_requests?select=id,user_id,status,cancellation_requested_at` | `200`; ownership and cancellation columns present |
| `GET /rest/v1/callback_requests?select=id` | `200`, empty array |
| Booking insert → read → delete | `201` → row with `status: requested` → `204` |
| Callback insert → delete | `201` → row with `delivery_status: demo_only` → `204` |

The service role key was sent as the `apikey` header only. The new
`sb_secret_…` format is rejected by GoTrue when also sent as
`Authorization: Bearer`; `lib/db/save.ts` was updated to omit the Bearer header
for new-format keys and keep it for legacy `service_role` JWTs. A fixture test
in `tests/persistence.test.ts` asserts that header shape.

## Supabase Auth

`GET /auth/v1/settings` reported:

- `external.email: true`
- `external.google: true` after the provider was configured
- `mailer_autoconfirm: true` while confirmation was temporarily disabled; the
  user re-enabled confirmation later the same day, and a follow-up check
  reported `mailer_autoconfirm: false`
- `disable_signup: false`

A temporary user was created through the admin API and signed in with the
publishable key to confirm the browser credential path. That user was deleted.

The full app flow was then driven in Chromium against the production build:

| Flow | Result |
| --- | --- |
| `/sign-up` with confirmation off | Session created, redirected to `/account` |
| Account page | Name, email and “Email status: Confirmed” shown |
| `POST /api/booking` with the session | `200`, reference returned, `attachedToAccount: true` |
| `/bookings` | The new request appears with status “Requested” |
| Sign out | Session cleared, redirected to `/` |
| `/sign-in` | Signed back in, redirected to `/account` |
| `/forgot-password` | Form renders with the neutral notice path |
| Browser console | No errors during the run |

The probe user and booking were deleted after the check.

## Google OAuth

- The provider is enabled in Supabase and `NEXT_PUBLIC_ENABLE_GOOGLE_AUTH=true`.
- The button renders on `/sign-in` and `/sign-up`.
- Clicking it redirects to `accounts.google.com` with:
  - `redirect_uri=https://xeycenrifisdwhpyelwd.supabase.co/auth/v1/callback`
  - `client_id` present
  - `scope=email profile`
- The user completed a real Google sign-in on the Vercel deployment. `/account`
  reported the Google account name, email, `Email status: Confirmed` and
  `Sign-in method: google`.

The Google Cloud client, Supabase provider and Supabase redirect allow-list are
therefore configured consistently for the production origin.

## Gemini

- The supplied key authenticated against `generativelanguage.googleapis.com`
  with the `x-goog-api-key` header used by the AI SDK.
- `gemini-3.5-flash-lite` is present in the model list and matches the repo
  default.
- `POST /api/chat` returned `200` and streamed a grounded tool selection.
- A Dubai question selected the Palm Tandem Skydive package.
- An AFF course question returned `view: "unknown"` because `lib/ai/tools.ts`
  exposes `packages` and `facts` but not `courses`. The fallback is honest; it
  does not invent an answer. This remains an optional content gap.

## Vercel deployment

- Repository imported from GitHub (`main`), framework preset Next.js.
- Environment variables added for Production and Preview; the Supabase
  integration from the import screen was deliberately skipped to avoid
  conflicting `SUPABASE_*` values.
- `/`, `/sign-in` and `/sign-up` returned `200`.
- The unconfigured-auth notice is absent, and the Google button is rendered, so
  the public environment values were present at build time.
- Supabase Site URL and redirect URLs were set for both
  `https://greedy-adventures-ai-ashen.vercel.app` and `http://localhost:3000`.

## Configured browser run

`node tests/browser.mjs` was run against the production build on
`http://127.0.0.1:3000` with the live services configured. It passed at 1440px
and 390px, confirmed that the callback API rejects invalid input with `400`, and
confirmed the configured auth state: no fail-closed notice, an enabled submit
button, and the Google button rendered. Output is saved as
`browser-checks-configured.txt`.

The script now branches on whether `/sign-in` shows the unconfigured notice, so
the same file covers both credentialed and credential-free runs.

## Confirmation re-enabled and callback notices

After the first live pass, the user turned email confirmation back on. A check of
`GET /auth/v1/settings` then reported `mailer_autoconfirm: false`,
`external.email: true` and `external.google: true`.

That exposed a UI gap: `/auth/callback` redirected failures to
`/sign-in?notice=link-expired`, but the sign-in page ignored the parameter, so a
failed confirmation looked like a silent redirect. Fixed by:

- Mapping only known notice codes (`link-expired`, `oauth-failed`,
  `authentication-unavailable`) to text on `/sign-in`, so an arbitrary query
  string cannot inject copy onto a credential page.
- Redirecting Supabase OAuth error callbacks (`?error=...`) to
  `/sign-in?notice=oauth-failed` instead of dropping them.
- Asserting both notices in `tests/browser.mjs`.

The configured browser run passed again after the change
(`browser-checks-configured.txt`), along with typecheck, lint and 25 unit tests.

Known limitation at this state: without custom SMTP, email/password sign-up only
delivers confirmation to project team addresses (2 messages per hour). See
`## Not verified`.

## Not verified

- SMTP delivery. Confirmation was switched back on at the end of the day, but
  no custom SMTP server is configured. Supabase's built-in mailer only sends to
  project team addresses and is limited to 2 messages per hour, so confirmation
  and password-reset delivery to other addresses is untested and will fail with
  "Email address not authorized". Google accounts are confirmed by the provider
  and are unaffected.
- A custom domain and Resend domain verification.
- Live availability, payments, operator confirmations or refunds. These are out
  of scope and no integration claims are made.
- Google-only sign-in. Both email/password and Google remain available; hiding
  the email forms was discussed but not implemented, because the assignment
  requires email/password auth.

## Security note

The Supabase secret and Gemini keys were pasted into the chat during this
assessment and are stored only in the git-ignored `.env.local` and the Vercel
environment. The user decided not to rotate them because the project will be
closed after the one-day assessment. Do not reuse these credentials in another
project.
