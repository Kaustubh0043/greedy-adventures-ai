You are taking over an existing Full-Stack AI Intern take-home assignment for Greedy Adventures.

PROJECT DIRECTORY:
D:\greedy-adventures-ai

GITHUB REPOSITORY:
https://github.com/Kaustubh0043/greedy-adventures-ai.git

BRANCH:
main

LATEST COMMIT:
595088a

The previous coding agent completed the project foundation and partial website research before reaching its weekly usage limit. Continue from the existing work. Do not restart the project or repeat completed research.

## 1. Existing context and AI workflow

Read and follow:
- AGENTS.md
- .cursor/rules/
- .cursor/skills/
- docs/project-brief.md
- docs/architecture.md
- docs/roadmap.md
- ai-log/notes/homepage-extract.json
- ai-log/prompt-log.md
- Existing prompts and README

Record this entire prompt verbatim as ai-log/prompts/003-implementation.md and update the prompt log with the actual tool name and timestamp.

Preserve all previous prompts, including unsuccessful attempts. Never fabricate AI interaction history.

Use existing rules and skills wherever applicable.

## 2. Implementation objective

Build a production-quality, responsive recreation of the Greedy Adventures homepage with a deeply integrated AI skydiving concierge.

This is not a generic chatbot project. The final product should look like a feature built by the company's own engineering and design team.

Prioritize working software over additional planning documents.

## 3. Technology stack

Use:
- Next.js App Router
- TypeScript with strict mode
- Tailwind CSS
- Motion for purposeful animations
- Lucide icons
- Vercel AI SDK
- Gemini Flash or another verified, available free-tier model
- Supabase PostgreSQL for booking persistence
- Zod for validation
- Vercel-compatible architecture

Briefly compare Vercel AI SDK, assistant-ui and one other open-source chat solution. Record the selection rationale in the README.

Verify current SDK compatibility and model availability before installing dependencies. Do not assume outdated model identifiers or free-tier quotas.

Do not introduce unnecessary paid services.

## 4. Homepage recreation

Use ai-log/notes/homepage-extract.json as the primary existing design reference.

Recreate the official homepage, including:
- Navigation and official logo
- Immersive skydiving hero
- FIND YOUR KIND OF ADVENTURE
- WHERE TO NEXT?
- WHY GREEDY ADVENTURES
- PICK YOUR FIRST JUMP
- READY TO JUMP ON YOUR OWN?
- FROM THE PLANE DOOR
- READ BEFORE YOU JUMP
- NERVOUS? GOOD. ASK AWAY.
- Footer

Preserve the original content, section hierarchy, layout character and brand identity.

Design tokens:
- Brand black: #111111
- Primary: #171717
- Background: #FFFFFF
- Muted surfaces: #F5F5F5
- Borders: #E5E5E5
- Secondary text: #737373
- Heading font: League Gothic
- Body font: Inter
- Pill-shaped primary buttons
- Base radius: 10px

The extracted viewport was 730px wide. Do not blindly apply those measurements to desktop layouts.

Use the original image URLs from the extracted data. Verify asset accessibility and provide graceful fallbacks.

Do not use orange or violet accents, decorative gradients, sparkle icons, excessive rounded cards, generic SaaS layouts or default AI chatbot templates.

## 5. AI concierge experience

Build a custom, brand-native chat interface integrated with the existing Contact us and Ask us anything entry points.

Desktop:
- Floating branded launcher
- Spacious chat panel
- Responsive positioning
- Minimize and close functionality

Mobile:
- Full-screen or near-full-screen chat
- Safe-area support
- Keyboard-aware composer
- Comfortable touch targets

Initial experience:
- Official brand identity
- Editorial welcome heading
- Authentic skydiving photography
- Short introduction
- Suggested actions:
  - Find my first jump
  - Compare packages
  - Watch the experience
  - Plan my booking

Implement:
- Real streaming AI responses
- Multi-turn conversational context
- Markdown rendering
- Automatic scrolling with sensible behavior
- Stop generation
- Retry failed responses
- New conversation
- Accessible keyboard interaction
- Clear error states
- Human assistance fallback

## 6. Generative UI and rich responses

The assistant must render structured React components inside the conversation, not merely text descriptions.

Create reusable components for:
- Destination cards
- Skydiving package cards
- Package comparisons
- Photo galleries
- Inline playable video cards
- Booking date picker
- Booking review card
- Booking success state
- Human assistance card

Package cards must display verified:
- Package name
- Destination
- Authentic photograph
- Price and currency
- Inclusions
- Duration and altitude where confirmed
- Relevant actions

Use typed server-side tools and validated structured data.

Never let the model invent arbitrary component data, prices, media URLs or booking details.

## 7. Grounded company knowledge

Use official Greedy Adventures pages as the factual source.

The existing homepage extraction contains links to:
- Pattaya
- Nepal
- Mount Abu
- Dubai
- Indonesia
- Russia
- Tandem skydiving packages
- AFF and A License courses
- Official blog articles
- Cancellation and booking policies

Complete only the missing research necessary for implementation.

Verify actual package prices, inclusions, eligibility restrictions, booking policies, media URLs and human contact methods.

The homepage extraction contains truncated package descriptions and a potential Nepal altitude inconsistency. Resolve these using official package pages before exposing the information.

Video posters were extracted, but playable video URLs were not. Locate and verify genuine playable company media. Never invent video URLs.

Store verified knowledge in a typed, maintainable dataset with source URLs and retrieval dates.

If information is missing or contradictory, the assistant must acknowledge uncertainty and offer human assistance.

Do not use general model knowledge to invent company-specific answers.

## 8. Booking workflow

Implement an interactive booking request flow:

1. User selects a verified package.
2. Assistant displays a booking card.
3. User selects a preferred date.
4. User provides required contact details.
5. Show a complete booking summary.
6. Require an explicit confirmation action.
7. Validate and persist the request on the server.
8. Display the successful result and reference number.

Important:
- Never persist a booking before explicit confirmation.
- Never claim real slot availability without an authoritative availability source.
- Distinguish a saved booking request from a confirmed commercial reservation.
- Validate dates, package IDs and contact information server-side.
- Implement idempotency to prevent duplicate requests.
- Do not trust client-provided pricing.
- Never connect to the company's real booking or payment systems without authorization.

Use Supabase for persistent storage and include the required database migration.

If credentials are missing, prepare the integration and clearly document the setup. Do not silently substitute fake successful bookings.

## 9. Premium animation and interaction

Use subtle, purposeful animations:
- Chat launcher entrance
- Smooth panel opening and closing
- Message entrance transitions
- Package card reveal
- Smooth booking step transitions
- Animated confirmation checkmark after successful persistence
- Button interaction feedback
- Skeleton loading for packages and media
- Subtle streaming response indicator

Avoid generic circular loading spinners where skeletons or inline progress are more appropriate.

Respect prefers-reduced-motion.

Animations must not interfere with performance, accessibility or usability.

## 10. Engineering quality

Maintain clean separation between:
- UI components
- Chat orchestration
- AI provider integration
- Typed AI tools
- Company knowledge
- Booking services
- Database access
- Validation
- Shared types

Include:
- .env.example
- Server-only secret handling
- Input validation
- Rate limiting or documented abuse controls
- Safe error responses
- Prompt injection resistance
- Accessible components
- Responsive layouts
- Loading and empty states

Do not expose API keys, service-role credentials or personal data.

Do not modify unrelated existing files unnecessarily.

## 11. Testing and verification

Run:
- TypeScript checks
- ESLint
- Production build
- Relevant unit and integration tests

Verify:
- Homepage rendering
- Mobile responsiveness
- Chat interaction
- Real model integration when credentials are available
- Structured package cards
- Photo and video rendering
- Booking confirmation gate
- Duplicate booking prevention
- Unknown-question fallback
- Error recovery

Use browser tools if available to inspect the actual rendered application.

Do not claim tests passed unless they were executed successfully.

## 12. Git and documentation

Create meaningful commits as implementation progresses.

Push completed, verified work to:
https://github.com/Kaustubh0043/greedy-adventures-ai.git

Use branch main. Never force-push.

Update README with:
- Project overview
- Local setup instructions
- Environment variables
- Database setup
- Chat SDK comparison and selection
- AI model selection
- Architecture overview
- AI-assisted development process
- Known limitations
- Testing instructions

Preserve the complete AI workflow history.

## 13. Execution instructions

Begin implementation immediately after reading the existing repository.

Do not spend the entire session writing plans.

Prioritize:
1. Working Next.js application and homepage
2. Branded chat interface
3. Grounded AI integration
4. Rich interactive components
5. Booking persistence
6. Testing and polish

If context or usage limits approach, finish the current coherent task, commit and push it, and document exactly where the next agent should resume.

Ask me only when credentials, permissions or an essential decision are required.

Do not deploy to Vercel without my explicit approval.

At the end, report implemented features, actual test results, commit hashes, remaining blockers and the command to launch the application locally.

Start building now.