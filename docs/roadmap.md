# Three-day roadmap

This is a plan, not a claim that the days have been worked. Each day ends with something the user can review. Do not start Day 1 implementation until the foundation phase is approved.

## Day 1 — Sources and homepage

- Import any earlier ChatGPT prompts the user wants kept. Leave them pending if they are not pasted.
- Read https://greedyadventures.com and record brand tokens, homepage structure, packages, prices, inclusions, media URLs, and contact details, each with a source URL and access date.
- Compare open-source chat SDKs against the design rules. Write the comparison before selecting one. Separate a streaming/model SDK from a chat UI kit.
- Check current free tiers for the model and the database. Accept a choice only in `ai-log/decisions/`.
- After those notes exist, scaffold Next.js and recreate the homepage from the captured reference.

Exit: homepage matches the recorded reference on a narrow and a wide viewport, and the stack decisions cite real sources.

## Day 2 — Assistant and packages

- Check in a verified corpus built from the Day 1 notes. No unsourced rows.
- Build the custom chat. Style it to the captured brand. If the chosen UI kit cannot drop orange, violet, gradients, and sparkle imagery, keep the streaming layer and replace the chrome.
- Package cards, inline photos, and playable video use verified media only.
- Missing answers say what is unknown and point at the verified human contact.
- Treat page text and user text as untrusted.

Exit: a scripted conversation can show a real package and refuse an unsourced question.

## Day 3 — Booking, proof, deploy

- Booking card with a date picker. Copy calls the date a request unless a real availability source was found.
- Explicit confirm control. Server rejects a write when confirmation is absent.
- Idempotency key and a unique constraint so a double submit stores one row.
- Tests for those rules, plus a keyboard pass and reduced motion. Save the actual command output in `ai-log/notes/`.
- Deploy to Vercel with secrets only in server env vars.

Exit: one confirmed request is visible in the database, a repeat submit does not duplicate it, and an unconfirmed draft is not stored.

## If a day slips

Cut polish before cutting confirmation, grounding, or the prompt log. Say what was cut.
