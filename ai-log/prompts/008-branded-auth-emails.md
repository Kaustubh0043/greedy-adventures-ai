# 008 — Branded Auth email templates

Date: 2026-12-08
Source: OpenCode (DeepSeek V4.1 Flash Free)
Status: recorded

Continuation after Gmail SMTP delivery was confirmed working.

## Prompt

> yup working can we update the template?

## Outcome

- Added branded confirmation and password-reset HTML under
  `supabase/email-templates/`, with a README covering subject lines, paste
  steps and markup rules.
- Templates use table layout and inline CSS, no images or web fonts, and keep
  `{{ .ConfirmationURL }}` in both the button and fallback link.
- Documented that Supabase templates live in the dashboard, so the repo files
  are the source to paste in.
- Updated README and the live-services note: confirmation delivery now runs on
  custom Gmail SMTP rather than the built-in mailer; password-reset delivery was
  configured but not exercised.
- Not verified: how the new templates render in real inboxes until they are
  pasted into Supabase and triggered.
