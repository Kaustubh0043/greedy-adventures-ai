# 007 — Email confirmation re-enabled and callback notices

Date: 2026-12-08
Source: OpenCode (DeepSeek V4.1 Flash Free)
Status: recorded

Follow-up to prompt 006 after the live deployment was working.

## Prompts, in order

> i turned on the confirm email and I LOVE YOU ai is working all fine

## Outcome

- Verified the project now reports `mailer_autoconfirm: false` (confirmation
  required) with email and Google providers still enabled.
- Found and fixed a silent failure: `notice` codes from `/auth/callback` were
  not rendered on `/sign-in`. Only known codes are mapped to text; unknown
  values are ignored.
- OAuth error callbacks now redirect to `/sign-in?notice=oauth-failed`.
- Browser checks assert both notices; configured run passed at 1440px and 390px.
- Documented the default-SMTP restriction: with no custom SMTP server, only
  project team addresses receive confirmation or reset mail, at most 2 per
  hour. Google sign-in is unaffected because Google accounts arrive confirmed.
