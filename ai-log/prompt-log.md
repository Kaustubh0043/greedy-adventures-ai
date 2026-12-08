# Prompt log

Chronological index of original prompts. The message text lives in `prompts/`. This file is only the index.

Rules:

- Append rows. Do not renumber, rewrite, or delete an earlier prompt.
- Sources are `ChatGPT` (pasted by the user) or `Cursor` (this coding agent).
- Status is `recorded` or `pending manual import`.
- If a date was not on the original message, write `unknown`. Do not guess one.
- Corrections and failed attempts get new ids. They do not replace the previous file.

## Earlier ChatGPT conversations

Pending manual import. Any ChatGPT chats that happened before this repository existed are not in the workspace. No titles, dates, or summaries are listed for them. Paste the original transcript and add a row when you want one imported.

## Entries

| ID | Date | Source | File | Status |
| --- | --- | --- | --- | --- |
| 001 | 2026-12-06 21:13 IST | Cursor | [prompts/001-cursor-foundation.md](prompts/001-cursor-foundation.md) | recorded |
| 002 | 2026-12-07 12:45 IST | Cursor | [prompts/002-research-and-design.md](prompts/002-research-and-design.md) | recorded |

Timestamps are the times on the Cursor messages that contained those prompts. They were not inferred from a ChatGPT export. Earlier ChatGPT conversations remain pending manual import.

| 003 | 2026-12-07 21:37 IST (recorded) | OpenAI Codex | [prompts/003-implementation.md](prompts/003-implementation.md) | recorded |
| 004 | 2026-12-07 | Cursor | [prompts/004-kilo-homepage-visual-correction.md](prompts/004-kilo-homepage-visual-correction.md) | recorded |
| 005 | 2026-12-07 23:20 IST | OpenCode (DeepSeek V4.1 Flash Free) | [prompts/005-opencode-full-site-replication.md](prompts/005-opencode-full-site-replication.md) | recorded |
| 006 | 2026-12-08 | OpenCode (DeepSeek V4.1 Flash Free) | [prompts/006-live-services-and-deployment.md](prompts/006-live-services-and-deployment.md) | recorded, secrets redacted |
| 007 | 2026-12-08 | OpenCode (DeepSeek V4.1 Flash Free) | [prompts/007-confirm-email-and-notices.md](prompts/007-confirm-email-and-notices.md) | recorded |
| 008 | 2026-12-08 | OpenCode (DeepSeek V4.1 Flash Free) | [prompts/008-branded-auth-emails.md](prompts/008-branded-auth-emails.md) | recorded |

Agent note: OpenCode was used as a supplementary coding agent after the previous agents reached their usage limits. The selected model was DeepSeek V4.1 Flash Free. It continues the existing implementation rather than restarting it, and this prompt was saved verbatim before application code changed.

| ID | Date | Source | File | Status |
| --- | --- | --- | --- | --- |
| 009 | 2026-12-08 | OpenAI Codex | [prompts/009-final-refinements.md](prompts/009-final-refinements.md) | recorded |
| 010 | 2026-12-08 | OpenAI Codex | [prompts/010-screenshot-context.md](prompts/010-screenshot-context.md) | recorded |
| 011 | 2026-12-08 | OpenAI Codex | [prompts/011-google-button-scope.md](prompts/011-google-button-scope.md) | recorded |
| 012 | 2026-12-08 | OpenAI Codex | [prompts/012-final-mobile-release.md](prompts/012-final-mobile-release.md) | recorded |
| 013 | 2026-12-08 | OpenAI Codex | [prompts/013-account-avatar.md](prompts/013-account-avatar.md) | recorded |
