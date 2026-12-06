# AI development workflow

How the coding agent works on this repo. Specialized behavior is stored as Cursor project skills, which this editor loads from `.cursor/skills/`. Always-on constraints live in `.cursor/rules/`.

## Rules

| File | Role |
| --- | --- |
| `.cursor/rules/project.mdc` | Scope, phase gate, engineering defaults |
| `.cursor/rules/design.mdc` | Brand, motion, accessibility, banned styling |
| `.cursor/rules/architecture.mdc` | Layers and provisional stack choices |
| `.cursor/rules/security.mdc` | Secrets, validation, confirmation, untrusted text |
| `.cursor/rules/testing.mdc` | What to test and how to record real output |

All five use `alwaysApply: true` so they hold during planning, before any source files exist.

## Skills

| Skill | When it runs |
| --- | --- |
| `record-prompt` | A new phase prompt, a correction, or a request to log a prompt |
| `verify-company-facts` | Any company fact, price, package, media item, or assistant answer |
| `record-decision` | Choosing a library, model, database, or SDK |

Skills are the supported, committable way to specialize the agent. This phase does not add custom subagent definition files. A stable on-disk schema for those was not verified here, so none were invented.

## Built-in subagents

During later phases the parent agent may use Cursor's built-in Task subagents:

- `explore` to find files or trace a flow in this repo
- `generalPurpose` for an isolated spike that should not clutter the main thread

`bugbot` and `security-review` run only when the user explicitly asks for that review. Their prompts are fixed by the editor.

## Order of work

1. Save the user prompt verbatim (`record-prompt`).
2. Plan. List assumptions, blockers, and what is still unverified.
3. If the plan selects a technology, write research, then a decision record, then code.
4. Implement inside the four layers. Validate on the server.
5. Run the relevant checks. File the real output under `ai-log/notes/`.
6. Stop at the phase boundary and wait for approval.

## Honesty

Do not backfill ChatGPT history, research, test logs, or commits. A pending import stays pending until the original text is pasted.
