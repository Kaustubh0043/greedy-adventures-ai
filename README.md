# Greedy Adventures AI

A responsive recreation of the Greedy Adventures homepage and a skydiving concierge for first-time jumpers. Open **Contact us** or **Ask us anything** to compare four sourced tandem packages, watch an official tandem film, or request a preferred date.

## Run locally

Use Node.js 22.13 or later in the Node 22 series. From the repository root:

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. The homepage, curated chat actions, comparison and booking review work without service credentials. Free-text questions require a Gemini key. Saving a request requires a configured database.

| Server environment variable | Purpose |
| --- | --- |
| GOOGLE_GENERATIVE_AI_API_KEY | Gemini Developer API key |
| GEMINI_MODEL | Defaults to gemini-3.5-flash-lite |
| SUPABASE_URL | URL of your own Supabase project |
| SUPABASE_SERVICE_ROLE_KEY | Server-side key for its REST API |

Use a dedicated Supabase project. Run [001_requests.sql](supabase/migrations/001_requests.sql) in its SQL editor, set the environment variables and restart Next.js. The migration enables row-level security and restricts anonymous and authenticated clients. Only the server reads the reference after writing the explicitly confirmed request. A unique key covers retries and concurrent submissions. Reuse with different details returns a conflict. The submitted date expresses a preference. A reference identifies a request in the demo database. There is no payment, inventory or operator reservation integration.

## Concierge architecture

The App Router serves the homepage and API routes. Client components own the thread, playback and draft form. The Gemini adapter calls a single read-only tool in [lib/ai/tools.ts](lib/ai/tools.ts). It streams a selection of approved sentences, package IDs and display types. React resolves those into Markdown, package cards, comparisons, galleries, films or booking controls. A user’s contact fields stay in the booking form and go only to the booking API at confirmation.

The server validates chat history and booking input with Zod. Package amounts and currencies come from the [verified catalog](content/verified/catalog.ts). Free-text user messages and prior turns are untrusted. The model has no database tool and cannot provide a media URL or price to a card. Unknown questions lead to the official callback entry point. Review the operator’s current package page before relying on price or eligibility. Checked-in facts represent the retrieval date in the catalog.

## SDK and model choice

| Option | Fit for this build |
| --- | --- |
| Vercel AI SDK | Streams typed tool calls through a Next.js route and leaves the panel design to the application. Selected. |
| assistant-ui | Provides accessible React thread primitives and adapters. Its additional thread runtime overlaps this small custom UI. |
| CopilotKit | Supports generative UI and agent integration. This concierge needs one read-only tool and a separate transactional form. |

Google lists free-tier input and output for the configured Flash-Lite model. Effective access and limits depend on the project. Use a free-tier project and verify model access in AI Studio. Free-tier prompts may be used to improve Google products. Keep personal contact details in the dedicated form. [Google pricing](https://ai.google.dev/gemini-api/docs/pricing) · [SDK research](ai-log/research/implementation.md)

## Checks

```powershell
npm run typecheck
npm run lint
npm test
npm run build
npm start -- --hostname 127.0.0.1 --port 3031
```

In a second terminal run `node tests/browser.mjs`. Set `CHROME_PATH` for a different Chrome executable and `TEST_URL` for a different local server. Browser checks use synthetic contact details, intercept the final write, exercise the SDK stream with a fixture, and cover mobile and desktop. Adapter tests use an isolated REST fixture. Evidence lives in [ai-log/notes](ai-log/notes/).

## Operational limits

The catalog covers one filming tier per tandem destination. Other tiers, training courses and destination guides link to the official site. Images and films depend on the official remote hosts. A human must confirm eligibility questions outside the corpus, availability and individualized cancellation charges. There is no authentication, transcript persistence or live inventory feed.

Before making a public deployment, apply a per-IP rate-limit rule at the hosting edge to POST /api/chat and /api/booking, cap request body sizes, configure Gemini project quotas and restrict database access to authorized operators. The demo does not provision these hosting controls. Avoid logging request bodies and set retention limits for contact information in the Supabase project.

## Development history

The [prompt index](ai-log/prompt-log.md) preserves the original assignment phases. This implementation continues commit 595088a and uses the existing homepage extraction. Decisions and dated evidence are in [ai-log](ai-log/). Earlier ChatGPT history remains pending manual import.
