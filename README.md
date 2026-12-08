# Greedy Adventures AI

A responsive recreation of the public Greedy Adventures front end with a skydiving concierge, Supabase accounts, booking requests, cancellation requests and demo callback requests.

The app follows the official homepage structure and type scale, and uses the public package prices captured in [content/verified/catalog.ts](content/verified/catalog.ts). It is an independent assignment build, not the live Greedy Adventures service.

## Live assessment deployment

The configured build is deployed at
<https://greedy-adventures-ai-ashen.vercel.app/> on Vercel. It uses the same
Supabase project for accounts, booking requests and demo callback requests.
Google sign-in and Gemini free-text answers are live. Signup confirmation delivery through Gmail SMTP was verified on 2026-12-08; see [Operational limits](#operational-limits). This remains an
independent assignment deployment, not the live Greedy Adventures service.

## Run locally

Use Node.js 22.13 or later in the Node 22 series. From the repository root:

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. The homepage, curated chat actions, comparison and booking review work without service credentials. Free-text questions require a Gemini key. Accounts and saved requests require Supabase.

### Environment

| Variable | Scope | Purpose |
| --- | --- | --- |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Server | Gemini Developer API key for free-text concierge answers |
| `GEMINI_MODEL` | Server | Defaults to `gemini-3.5-flash-lite` |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL, also used by the browser auth client |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase anon key, constrained by row-level security |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Writes booking and callback requests and records cancellations |
| `SUPABASE_URL` | Server only | Optional alias for deployments that already use the earlier API-only template |
| `NEXT_PUBLIC_ENABLE_GOOGLE_AUTH` | Public | Set to `true` only after the Google provider is configured in Supabase |

Do not expose the service-role key to the browser. Use a dedicated Supabase project. Apply both migrations in order in the SQL editor:

1. [001_requests.sql](supabase/migrations/001_requests.sql) — booking request table and service-role write policy.
2. [002_accounts_callbacks.sql](supabase/migrations/002_accounts_callbacks.sql) — booking ownership, status and cancellation fields, the callback table, and owner-only read access.

The migrations enable row-level security. Signed-in users can read only their own booking rows. The callback table has no client grants; only the server service role can insert or read it.

For email confirmation, password reset and Google OAuth, allow the callback
route on each origin you use. Set the Supabase Site URL to that origin as well:

```text
http://localhost:3000/auth/callback
https://greedy-adventures-ai-ashen.vercel.app/auth/callback
```

Email confirmation and reset links return through `/auth/callback`, which
exchanges the code or token before redirecting to `/account` or
`/reset-password`. Failed or expired links and OAuth failures land on
`/sign-in` with an explanatory message instead of a silent redirect. Google
sign-in is hidden unless `NEXT_PUBLIC_ENABLE_GOOGLE_AUTH=true`; the provider and
redirect chain were verified end to end on the assessment deployment on
2026-12-08.

### Auth email templates

Supabase keeps Auth email templates in the dashboard, so the branded versions
live in [supabase/email-templates](supabase/email-templates) and are pasted in
manually. That folder has the confirmation and password-reset HTML, the subject
lines, and the rules the markup follows (inline CSS, no web fonts or images,
`{{ .ConfirmationURL }}` unchanged).

The Google button appears above the email fields on both authentication pages.
Open the [confirmation preview](supabase/email-templates/previews/confirm-signup.html)
or [password reset preview](supabase/email-templates/previews/recovery.html) locally.
These previews use dummy destinations. Paste the parent folder’s templates into
Supabase. [Local verification results](ai-log/notes/009-auth-refinements.md).

## What is implemented

- **Recreated public site** — hero, destination rail, why cards, tandem packages, courses, reels, stories, finale and footer, using local copies of the public imagery.
- **Accounts** — email/password sign-up and sign-in, email verification callback, forgot password, reset password, sign out, My account and My bookings.
- **Booking requests** — explicit review and confirmation before saving; an idempotency key prevents duplicate writes; signed-in requests are attached to the account and visible only to that account.
- **Cancellation requests** — a signed-in owner can record a cancellation request and optional note. This does not cancel a real reservation or trigger a refund.
- **Demo callback requests** — the Contact us modal has a country code selector, phone validation, optional interest and question, keyboard close, focus handling, rate limiting, and a database record labelled `demo_only`.
- **Policies** — `/privacy`, `/terms` and `/cancellations` reproduce the official public policy text with a clear notice that this app is an independent build.
- **Concierge** — the existing AI SDK/Gemini tool flow is preserved. It renders grounded package cards, comparisons, destination cards, official reel videos, playable tandem film, an explicit booking review form, and a human callback fallback.

### Demo boundaries

Callback requests are stored only in this assignment's own Supabase project. They are **not sent to Greedy Adventures**, and no employee receives them. The UI and API response say so.

Booking rows are requests for a preferred date, not reservations. No slot is held, no payment is taken, and no operator inventory is connected. Availability, eligibility and final pricing must be confirmed by the operator.

The public package pages remain the source of truth. Official images and reel videos are referenced or copied from the public site for this technical exercise; remote video hosts may change.

## Concierge architecture

The App Router serves the pages and API routes. Client components own the thread, playback and draft form. The Gemini adapter calls a single read-only tool in [lib/ai/tools.ts](lib/ai/tools.ts). It streams a selection of approved sentences, package IDs and display types. React resolves those into Markdown, package cards, comparisons, galleries, films or booking controls. Contact fields stay in the booking form and go only to the booking API at confirmation.

The server validates chat history, callback input and booking input with Zod. Package amounts and currencies come from the verified catalog. Free-text user messages and prior turns are untrusted. The model has no database tool and cannot provide a media URL or price to a card. Unknown questions lead to the official callback entry point.

## SDK, model and database choices

| Choice | Status |
| --- | --- |
| Vercel AI SDK + Gemini adapter | Selected in [001-chat-sdk.md](ai-log/decisions/001-chat-sdk.md) and [002-ai-model.md](ai-log/decisions/002-ai-model.md). |
| Supabase PostgreSQL + Auth | Extends the accepted database choice in [003-database.md](ai-log/decisions/003-database.md). Auth uses `@supabase/ssr` with cookie-bound clients. |
| Google OAuth | Verified end to end on the assessment deployment (2026-12-08). Hidden unless `NEXT_PUBLIC_ENABLE_GOOGLE_AUTH=true`. |

## Checks

```powershell
npm run typecheck
npm run lint
npm test
npm run build
npm start -- --hostname 127.0.0.1 --port 3031
```

Then run `node tests/browser.mjs` in another terminal. Set `CHROME_PATH` for a different Chrome executable and `TEST_URL` for a different local server.

The saved check outputs in [ai-log/notes](ai-log/notes/) are from this environment. Unit and adapter tests are deterministic. The browser checks use synthetic contact details and intercept the final booking write. Live Supabase Auth, Google OAuth, Gemini answers and booking/callback writes were verified on 2026-12-08 against the assessment project. Signup confirmation delivery was verified separately; the password-reset email flow still needs an end-to-end check. See [2026-12-08-live-services.md](ai-log/notes/2026-12-08-live-services.md).

## Operational limits

- The catalog covers one filming tier per tandem destination. Other tiers, training courses and destination guides link to the official site.
- Live availability, payments, operator confirmations and individualized cancellation charges are not integrated.
- The in-process rate limiter protects one Node process only. On Vercel it is per-instance, so it is not a real public limit. Before public traffic, add a hosting-level per-IP limit for `/api/chat`, `/api/booking`, `/api/callback` and the cancellation route, cap request body sizes, configure Gemini quotas and restrict database operators.
- Email confirmation is enabled on the assessment project and delivered through
  custom Gmail SMTP, verified by receiving a real confirmation email on
  2026-12-08. The sender is a Gmail address, deliverability is best-effort and
  mail can land in spam, and Gmail caps sending at roughly 500 recipients per
  day. Supabase's built-in mailer remains the fallback; it only reaches project
  team addresses. For production, use a verified domain with Resend or a similar
  transactional provider. Google accounts are confirmed by the provider and are
  unaffected.
- Avoid logging request bodies and set retention limits for contact information in Supabase.
- The account system in this build is not the live Greedy Adventures account system. Records belong to this assignment database.

## Development history

The [prompt index](ai-log/prompt-log.md) follows the assignment from the initial brief through the final account-avatar correction. Earlier ChatGPT conversations remain pending manual import. The repository includes the [official page captures](ai-log/references), [homepage DOM extract](ai-log/notes/homepage-extract.json), and [live-service and Vercel verification notes](ai-log/notes/2026-12-08-live-services.md).

The final submission includes two visual fixes:

- [`4dfe444`](https://github.com/Kaustubh0043/greedy-adventures-ai/commit/4dfe444) moved the Google button above the email fields, fixed the mobile help-button overlap, and updated the signup and password-reset emails. [Verification results](ai-log/notes/009-auth-refinements.md)
- [`ff985a5`](https://github.com/Kaustubh0043/greedy-adventures-ai/commit/ff985a5) centered the white initial in the account avatar. The layout check used a sample profile and production CSS at 375, 390, 430, and 1440px. Typecheck, lint, all 25 tests, and the production build passed.
