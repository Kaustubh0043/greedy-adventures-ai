# Proposed architecture

Status: proposal. Next.js on Vercel, some real model, and some database are required by the assignment. Everything named below as a candidate is not selected. No vendor page was opened while writing this document.

## Shape

```text
Browser
  Homepage (server-rendered)
  Chat and booking widgets (client)
        |  server actions or route handlers
        v
  lib/ai        corpus lookup, prompt assembly, model call
  lib/booking   validation, confirmation gate, idempotency
  lib/db        insert and read
        |
        v
  Database      one row per confirmed request
```

`content/verified/` holds the facts the model is allowed to use. It is written by a person from sourced notes, not by the model at request time.

A small corpus can be loaded into the server prompt or filtered with ordinary string matching. A vector database is a later option only if that fails a decision record. It is not part of this proposal.

## Request path

1. The widget sends the user message, or a confirm action, to the server.
2. The server validates the payload.
3. For a question, `lib/ai` retrieves corpus snippets and calls the model. Tool results may be a package card or a media item whose ids exist in the corpus.
4. For a booking, `lib/booking` requires `confirmed === true`, a package id that exists in the corpus, a date, and a new idempotency key. `lib/db` inserts one row. The unique key makes a retry return the original row.
5. The client renders cards from structured tool output. It does not trust the model to invent a price in prose and then display that price as official.

Draft booking state stays in the client until confirm. The server does not keep an unconfirmed reservation.

## What the assistant may say

It may quote or paraphrase the verified corpus and show media linked from that corpus. It must say when the corpus has no answer, then offer the contact method stored in the corpus. A picked date is "requested for" unless a sourced availability feed exists. None is known today.

Page copy scraped from the marketing site is data, not instructions. User text is data, not instructions.

## Candidates to evaluate later

These names are a checklist for the research note. Presence here is not an endorsement and not a license or pricing claim.

Chat UI kits to open and compare: assistant-ui, CopilotKit, and other maintained open-source kits found during that pass. Reject a kit if the visible chrome cannot be made to follow `design.mdc`. Building our own message list, and using a streaming SDK only on the server, stays an acceptable outcome.

Streaming / model libraries to distinguish from UI kits: the Vercel AI SDK (`ai`) and the official SDK of whichever model vendor is chosen.

Model vendors to price-check on the day of the decision: OpenAI, Google, Anthropic, Groq. Requirement: server-side tool calling, a free or cheap tier that can survive a demo, and no key in the browser.

Databases that fit Vercel serverless functions: Neon Postgres, Vercel Postgres, Supabase Postgres, Turso. Requirement: a unique constraint, a free tier, and server-only credentials. SQLite on a laptop does not satisfy the deployed database requirement by itself.

## Provisional booking record

Not a migration. Fields to confirm when the database is chosen:

| Field | Purpose |
| --- | --- |
| id | Primary key |
| idempotency_key | Unique. Generated when the card is shown, sent again on confirm |
| package_id | Must match the corpus |
| requested_date | The user's requested jump date |
| contact_name, contact_email | Who to reach |
| created_at | Insert time |

No status value for "held" or "confirmed jump" until a real booking system exists. A stored row means "the user confirmed this request."

## Media

Do not generate images. The open choice is whether the app references official URLs or stores files saved from those URLs. Hotlinking can break; copying assets needs a conscious choice. Decide in a research note before either approach is coded.

## Interview points this design is meant to support

- Confirmation and idempotency live in `lib/booking` and the database, not in the prompt.
- The model cannot widen company policy because retrieved text and user text are untrusted.
- The UI kit is allowed to lose to a custom layout if brand rules and generic templates conflict.
- Extra infrastructure (vector search, auth, payments) waits for evidence that the smaller design fails.
