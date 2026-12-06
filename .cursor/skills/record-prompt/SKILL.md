---
name: record-prompt
description: Saves the user's original prompt verbatim into ai-log before any implementation. Use when a new assignment phase starts, the user asks to log a prompt, or a message corrects or replaces an earlier prompt.
---

# Record a prompt

Do this before planning or editing product code for that request.

1. Read `ai-log/prompt-log.md` and use the next zero-padded id. Never renumber or rewrite an existing prompt file.
2. Create `ai-log/prompts/NNN-short-slug.md` containing only the user's message, unchanged. No summary, no cleanup, no title added above it.
3. Append a row to `ai-log/prompt-log.md` with id, date, source (`Cursor` or `ChatGPT`), filename, and status `recorded`.
4. If the user supplies an older ChatGPT transcript, store that text the same way and set source to `ChatGPT`. If they only mention that chats exist, leave the pending-import note. Do not invent titles, dates, or summaries.
5. Failed attempts and corrections get their own ids. Do not replace the earlier file.
