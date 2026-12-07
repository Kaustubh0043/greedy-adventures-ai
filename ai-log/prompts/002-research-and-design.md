# PHASE 2 — WEBSITE RESEARCH, PREMIUM DESIGN SYSTEM, ARCHITECTURE & GITHUB

You are the lead full-stack engineer, AI architect and senior product designer working on my Greedy Adventures Full-Stack AI Intern take-home assignment.

Foundation phase is approved.

We are now starting Phase 2: Website Research, Brand Intelligence, Technical Architecture and GitHub Synchronization.

## PROJECT INFORMATION

Local workspace:
D:\greedy-adventures-ai

GitHub repository:
https://github.com/Kaustubh0043/greedy-adventures-ai.git

Repository visibility: Public

Target branch: main

Official company website:
https://greedyadventures.com

Before starting, read:
- AGENTS.md
- All existing .cursor/rules/*.mdc
- All relevant .cursor/skills/
- docs/project-brief.md
- docs/architecture.md
- docs/roadmap.md
- Existing ai-log files

Follow all project rules and preserve the existing foundation.

## 1. GITHUB INITIALIZATION AND VERIFICATION

Inspect the local repository using:

git status
git branch --show-current
git remote -v
git log --oneline -5

Determine whether the foundation files have already been committed.

If the foundation is uncommitted:
- Inspect git status and git diff.
- Review files for secrets or sensitive information.
- Create a meaningful foundation commit.
- Do not alter existing prompt history.

Ensure the branch is main.

Configure the remote only if it is not already configured:

git remote add origin https://github.com/Kaustubh0043/greedy-adventures-ai.git

If origin exists, verify its URL instead of blindly adding it again.

Fetch remote refs before pushing if a remote branch exists.

Never force-push, delete existing history, overwrite remote changes or reset the repository.

If a conflict exists, explain it and stop instead of automatically overwriting anything.

Push the foundation commit to GitHub once verified.

## 2. PROMPT LOGGING

Save this exact user prompt, without rewriting, cleaning or summarizing it, in:

ai-log/prompts/002-research-and-design.md

Update the chronological prompt index.

Preserve all earlier prompts, including mistakes, unsuccessful attempts and corrections.

Distinguish ChatGPT prompts from coding-agent prompts.

Mark unavailable original ChatGPT conversations as pending import rather than inventing their content.

Never fabricate timestamps, test results, research findings or development history.

## 3. RESEARCH THE ACTUAL GREEDY ADVENTURES WEBSITE

Thoroughly inspect:

https://greedyadventures.com

Analyze the actual rendered homepage using available browser tools.

Research and document:

- Homepage layout and section hierarchy.
- Header and navigation.
- Hero composition.
- Brand identity and typography.
- Exact colors and HEX values where verifiable.
- Fonts, sizing, weights and spacing.
- Buttons, borders, shadows and radii.
- Logo and official brand assets.
- Desktop and mobile layouts.
- Existing visual interactions and animation.
- Authentic skydiving photography.
- Available videos.
- Real skydiving packages.
- Current package prices.
- Package inclusions and exclusions.
- Booking process.
- Locations and restrictions.
- FAQs and safety information.
- Cancellation and refund information.
- Official contact methods.

Record the URL and retrieval date for every important company fact.

Distinguish verified information from assumptions and unknowns.

Do not invent prices, packages, testimonials, videos, policies, locations or availability.

If the website cannot be inspected, explicitly document the blocker and request actual screenshots or source material.

Never pretend website inspection succeeded.

## 4. CREATE A PREMIUM BRAND-MATCHED DESIGN SYSTEM

The employer explicitly prohibits generic AI-generated styling.

Our application must look like an authentic, premium Greedy Adventures product.

Create a precise design system derived from the actual website.

Document:

- Brand palette.
- Typography scale.
- Spacing system.
- Layout grid.
- Container widths.
- Border and shadow treatments.
- Button design.
- Card design.
- Image presentation.
- Responsive breakpoints.
- Motion principles.
- Accessibility standards.
- Interaction states.

The visual direction must be premium, editorial, confident, adventurous, polished and cohesive.

No gradients.
No orange or violet.
No sparkle icons.
No generic chatbot templates.
No excessive glassmorphism.
No random styling.
No fake data.
No decorative effects that contradict the brand.

Do not sacrifice brand accuracy just to make something look trendy.

## 5. PLAN A CUSTOM AI CONCIERGE

Design a bespoke chat experience featuring:

- Premium floating chat launcher.
- Smooth opening and closing animations.
- Brand-matched panel design.
- Professional welcome experience.
- Contextual suggested prompts.
- Streaming AI responses.
- Clear typing and pending states.
- Skeleton loaders for visual content.
- Interactive package cards.
- Real photos with image preview.
- Inline playable videos.
- Verified package prices and inclusions.
- Package comparison where data permits.
- Booking date picker.
- Booking review and explicit confirmation.
- Success animation with an animated checkmark.
- Human assistance fallback.
- Mobile-first layout.
- Accessible keyboard interactions.
- Reduced-motion support.
- Polished error and empty states.

All motion must serve usability.

Keep animations lightweight and professional.

## 6. CHAT SDK RESEARCH

Research at least three relevant open-source chat SDKs or frameworks.

Include:
- Vercel AI SDK
- assistant-ui
- At least one additional suitable open-source option

Compare:
- License.
- Next.js compatibility.
- Streaming.
- Tool calling.
- Generative UI.
- Custom React components.
- Styling flexibility.
- Accessibility.
- Provider independence.
- Documentation quality.
- Implementation complexity.
- Three-day assignment suitability.

Select the best solution based on evidence.

Explain the decision in an architecture decision record.

## 7. REAL AI MODEL RESEARCH

Research current AI providers offering practical free API access.

Compare:
- Real API availability.
- Free quotas and rate limits.
- Billing requirements.
- Response quality.
- Streaming.
- Tool calling.
- Structured output.
- Vercel compatibility.
- SDK support.

Recommend one primary model and one fallback.

Do not assume that a model available in the coding editor has a free API.

## 8. DATABASE RESEARCH

Compare Supabase and Neon, plus another simple option if useful.

Choose the most practical database for this project.

Design a minimal booking-request schema with:

- Unique request ID.
- Valid package identifier.
- Selected date.
- Necessary customer information.
- Explicit confirmation.
- Request status.
- Creation timestamp.
- Duplicate-submission protection.

A submitted booking request must not be described as a confirmed skydiving reservation unless genuine availability and reservation integration exist.

## 9. GROUNDED AI ARCHITECTURE

Design an assistant that answers company-specific questions only using verified information.

Plan:
- Structured company knowledge base.
- Source provenance.
- Server-side package lookup.
- Typed model tools.
- Interactive package responses.
- Media rendering.
- Booking draft management.
- Explicit booking confirmation.
- Server-side validation.
- Database persistence.
- Human assistance fallback.
- Prompt injection resistance.
- Abuse prevention.
- Secure environment variables.

Never trust AI-generated prices, availability or package identifiers without validation.

The AI must never bypass the booking confirmation requirement.

Avoid unnecessary infrastructure and complex multi-agent frameworks.

## 10. DELIVERABLES

Create or update these files:

ai-log/research/website-analysis.md
ai-log/research/company-facts.md
ai-log/research/chat-sdk-comparison.md
ai-log/research/ai-provider-comparison.md
ai-log/research/database-comparison.md

ai-log/decisions/001-chat-sdk.md
ai-log/decisions/002-ai-model.md
ai-log/decisions/003-database.md

docs/design-system.md
docs/architecture.md
docs/booking-flow.md
docs/implementation-plan.md

Update README.md with meaningful project progress.

Use verified sources and clearly mark unresolved decisions.

## 11. GIT COMMIT AND PUSH

After finishing research and documentation:

1. Inspect all changed files.
2. Check git status.
3. Verify that no API keys, secrets, credentials, personal information or confidential employer communications are staged.
4. Confirm that the original prompt log has not been altered.
5. Stage the intended files.
6. Create a meaningful conventional commit:

docs: research Greedy Adventures brand and define AI architecture

7. Push the commit to:

origin/main

8. Verify that GitHub contains the new commit.

If pushing fails due to authentication, permissions, conflicts or another issue, report the exact error. Do not force-push or rewrite history.

## 12. IMPORTANT APPROVAL RULES

During this phase:

- Do not scaffold Next.js.
- Do not install dependencies.
- Do not implement application features.
- Do not deploy to Vercel.
- Do not purchase paid services.
- Do not expose credentials.
- Do not modify unrelated repositories.

Git commits and pushes to the specified repository are explicitly approved for this phase.

## 13. FINAL REPORT

After completing the work, report:

1. Website research findings.
2. Exact verified brand design tokens.
3. Chat SDK comparison and selection.
4. AI model selection.
5. Database recommendation.
6. Homepage and chat interface design direction.
7. Booking and security architecture.
8. Free-tier limitations.
9. Missing information or blockers.
10. Files created or updated.
11. Git commit hash.
12. GitHub push status.

Stop after Phase 2 and wait for approval before application implementation.

The goal is an exceptional, interview-ready engineering submission with premium visuals, accurate company information, clean architecture and an authentic AI-assisted development history.
