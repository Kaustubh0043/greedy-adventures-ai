# Development notes

Material work is recorded here with the commands that were run and the output
that came back. Do not add results that were not produced in this environment.

## Notes

| File | Contents |
| --- | --- |
| `official-dom.txt` | Outline of the captured official homepage DOM. |
| `official-sections.html` | Extracted homepage section markup used as the layout reference. |
| `official-auth-dom.html` | Captured official sign-in/sign-up DOM. |
| `official-legal-text.txt` | Official privacy, terms and cancellation copy. |
| `homepage-extract.json` | Structured extract of official section text and links. |
| `typecheck.txt` | Latest `npm run typecheck` output. |
| `lint.txt` | Latest `npm run lint` output. |
| `unit-tests.txt` | Latest `npm test` output (unit and REST-fixture tests). |
| `production-build.txt` | Latest `npm run build` output and route table. |
| `browser-checks.txt` | Latest Playwright functional run against the production build. |
| `browser-checks-configured.txt` | Playwright run against the same build with live Supabase, Google and Gemini configured. |
| `2026-12-08-verification.md` | What was checked during the site replication pass, fixes made, and what remains unverified. |
| `2026-12-08-live-services.md` | Supabase migrations, real auth and booking writes, Google OAuth, Gemini and the Vercel deployment, with remaining gaps. |

Screenshots live in `ai-log/references/verification/`:

| File | Viewport |
| --- | --- |
| `official-1440.png`, `official-390.png` | Captured official homepage at 1440px and 390px for comparison. |
| `desktop-1440.png`, `desktop-1920.png`, `mobile-390.png` | Current build, full page. |
| `callback-1440.png`, `callback-390.png` | Callback modal. |
| `concierge-1440.png` | Concierge empty state. |
| `sign-in-1440.png` | Sign-in page with unconfigured Auth state. |
