---
name: record-decision
description: Writes an interview-ready decision record before a library, model, database, chat SDK, or architecture option is treated as chosen. Use when selecting a dependency or when the user asks why a technical choice was made.
---

# Record a decision

Create `ai-log/decisions/NNN-short-slug.md` before adding the dependency or coding against the choice.

Include:

- Status: proposed, accepted, or rejected
- Date
- Decision in one sentence
- Alternatives actually compared (link the research note)
- Why this one, in terms a reviewer can challenge
- What was not verified (pricing page date, license, maintenance)
- What would force a revisit

Do not mark a choice accepted if the comparison has not been done. Naming a candidate in `docs/architecture.md` is not a decision.
