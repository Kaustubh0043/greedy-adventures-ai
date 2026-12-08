# Greedy Adventures — Complete Website Replication and Functional Enhancement

Act as a senior full-stack engineer, frontend specialist and QA engineer.


You are working on an existing Full-Stack AI Intern take-home assignment for Greedy Adventures.


Project directory: D:\greedy-adventures-ai


Repository: https://github.com/Kaustubh0043/greedy-adventures-ai.git


Branch: main


Latest known commit: 70210fc


Official website: https://greedyadventures.com/


Local application: http://localhost:3000


## 1. Project context


The project already contains:
- Next.js with TypeScript
- Existing homepage implementation
- AI concierge
- AI provider integration
- Supabase database integration
- Booking workflow
- Rich chat components
- Verified company knowledge
- Database migrations
- Automated tests
- AI development history


Previous agents attempted to replicate the official website using screenshots and extracted design information. However, the resulting homepage remains visually inaccurate.


We now have actual downloaded website HTML and resources.


Your objective is to faithfully reconstruct the official website's frontend, implement the necessary functional pages and preserve the existing AI assistant and booking architecture.


Do not restart the project.


## 2. Mandatory project inspection


Before editing, inspect:
- AGENTS.md
- .cursor/rules/
- .cursor/skills/
- docs/
- README.md
- package.json
- Existing application source code
- Existing environment variable templates
- Database migrations
- ai-log/prompt-log.md
- ai-log/notes/homepage-extract.json


Inspect all files inside:


D:\greedy-adventures-ai\ai-log\references\


Available references may include:
- official-homepage.html
- official-homepage_files/
- original-homepage.webp
- current-homepage.webp
- official-signin.html
- official-signup.html
- official-forgot-password.html
- official-cancellations.html
- official-privacy.html
- official-terms.html
- Corresponding downloaded resource directories
- Previous verification screenshots


Some downloaded HTML files may be incomplete, particularly files that are only 22–24 bytes.


Check their actual contents and file sizes.


If a reference is incomplete, inspect the corresponding public page directly on the official website using available browser or HTTP tools.


Never assume a downloaded file contains valid page content.


## 3. Mandatory AI workflow logging


The employer explicitly evaluates the AI-assisted development process.


Before modifying application code:
- Save this entire prompt verbatim under ai-log/prompts/ using the next available sequential number.
- Update ai-log/prompt-log.md with the actual timestamp, OpenCode and selected model.
- Record that OpenCode is a supplementary agent used following previous agent usage limits.
- Preserve previous prompts, rules, skills and agent history.
- Record significant implementation decisions and actual verification results.
- Do not fabricate AI history or test results.


Follow the original assignment requirements.


## 4. Homepage reconstruction


This is a faithful website replication task, NOT a creative redesign.


Use the downloaded HTML, CSS, fonts, assets and official live website as the source of truth.


Extract and reproduce:
- Actual DOM structure
- Container widths
- CSS grid and flex layouts
- Responsive breakpoints
- Typography
- Font sizes
- Line heights
- Margins and padding
- Image aspect ratios
- Image positioning
- Card dimensions
- Border radii
- Navigation behavior
- Carousel behavior
- Footer layout


Translate the relevant structure and styles into clean, reusable Next.js components.


Do not blindly execute or import downloaded third-party JavaScript, tracking scripts, authentication scripts or application bundles.


### Navbar


- Correct official logo with appropriate contrast.
- Transparent navbar over the homepage hero.
- Appropriate solid navbar on internal pages.
- Original Destinations, Learn and Blog navigation.
- Functional Sign in button.
- Correct desktop and mobile navigation.


### Hero


- Exact official hero photograph.
- Correct image crop and positioning.
- Match the original hero dimensions.
- Restore centered editorial heading and subtitle.
- Restore Destinations and Learn buttons.
- Correct the broken scroll indicator.
- Remove excessive dark overlays.
- Ensure readable text and buttons.


### Where to next?


- Recreate all six original destination cards.
- Match original portrait dimensions.
- Restore flags, overlays, destination names and verified starting prices.
- Match card spacing and responsive behavior.


### Why Greedy Adventures


- Match the original feature layout.
- Restore official icons, titles and descriptions.
- Correct excessive whitespace.
- Preserve authentic company content.


### Pick your first jump


- Recreate the original compact product cards.
- Match image proportions, duration badges, typography, inclusions and prices.
- Preserve verified package-specific information.
- Make relevant package interactions functional.


Destination starting prices and specific package prices are not interchangeable.


Verify the Pokhara package price and other package prices against their exact official product sources.


Do not change tests merely to accommodate unverified data.


### Ready to jump on your own?


- Recreate compact A License and AFF training cards.
- Do not stretch two cards across the entire container unless the official website does so.
- Match course information, images, dimensions and pricing.


### From the plane door


- Recreate the original multi-card portrait video carousel.
- Display multiple cards simultaneously on desktop.
- Restore country badges, captions and navigation.
- Use genuine verified playable video sources.
- Do not implement fake video playback.


### Read before you jump


- Restore the original article cards.
- Match photographs, titles, typography and spacing.
- Ensure article titles are visible.
- Use genuine official article links.


### Nervous? Good. Ask away.


- Restore the original full-width skydiving photograph.
- Match the original banner height and crop.
- Restore the left-aligned stacked editorial heading.
- Match the original supporting text and CTA.
- Connect Ask us anything to the existing AI concierge.


### Footer


- Restore the correct white logo.
- Recreate the original multi-column layout.
- Match Destinations, Company and Help sections.
- Restore copyright and legal navigation.
- Correct incorrectly stacked desktop columns.
- Ensure all relevant links work.


## 5. Authentication


Inspect the official Sign in and Sign up experiences.


Implement matching authentication pages or modals depending on the official design.


Required functionality:
- Sign in
- Sign up
- Email verification
- Forgot password
- Reset password
- Sign out
- My account


Use Supabase Auth.


Support email and password authentication.


If the official website offers Google authentication, reproduce the corresponding interface and implement it only through properly configured Supabase OAuth.


Do not display a functional-looking Google login button that silently fails.


If OAuth configuration is unavailable, clearly document the limitation.


Requirements:
- Proper form validation
- Loading states
- Accessible error messages
- Secure session handling
- Protected account routes
- No plaintext password storage
- No authentication bypass
- No fake login or registration success


Allow visitors to use the AI concierge without signing in.


## 6. My bookings


Implement a functional My bookings page using the existing database and booking architecture.


Users should be able to:
- View their own booking requests.
- View selected packages and destinations.
- View requested dates.
- View actual booking request status.
- Request cancellation where appropriate.


Enforce user ownership at the server and database levels.


Never expose another user's booking information.


Preserve explicit user confirmation before saving any booking request.


Do not claim that a skydiving slot is reserved unless genuine availability and reservation confirmation exist.


Do not invent payment processing or integrate real payments for this assignment.


## 7. Contact us — Request a call back modal


The official Contact us experience is NOT a separate page.


It opens a centered modal over a dimmed background.


Recreate the original modal with:
- White rounded container
- Dark translucent backdrop
- Circular close button at the top right
- League Gothic uppercase heading: REQUEST A CALL BACK
- Supporting text: Leave your number and we'll call you back to answer your questions.


Form fields:
1. Phone number with country flag and international dialing code selector.
2. Interested in (optional), with default value Not sure yet.
3. Your question (optional), using a multiline textarea.
4. Full-width black pill-shaped Request a call back button.
5. Privacy notice with Privacy policy link.


Question placeholder:
e.g. Is there an age or weight limit?


Privacy notice:
We use your details only to get back to you. See our Privacy policy.


Match the original modal's spacing, typography, border radii, field heights and responsive behavior.


Implement:
- Phone number validation
- Country code selection
- Optional interest selection using verified company offerings
- Loading and error states
- Accessible keyboard interaction
- Escape-to-close
- Focus management
- Secure server-side validation
- Rate limiting
- Database persistence for callback requests


The existing floating Contact us button should open this modal.


The AI concierge should remain separately accessible through its own launcher and Ask us anything entry points.


When the AI cannot confidently answer a question, offer the user the callback form as a human support option.


Do not send personal information to the real Greedy Adventures production backend.


Do not claim a real employee has received or will respond to the request unless an actual authorized delivery integration exists.


Clearly distinguish locally saved demo callback requests from genuine company communications.


## 8. Legal and cancellation pages


Implement:
- Privacy policy
- Terms and conditions
- Cancellation policy


Inspect the official public pages and reproduce their layouts.


Use verified official policy content or clearly identified official links.


Do not invent, modify or misrepresent legal policies.


Clearly distinguish the official company's policies from this independent assignment demonstration and its own data handling.


Implement cancellation requests for locally stored booking requests.


Do not falsely claim that an actual Greedy Adventures reservation has been cancelled or refunded.


## 9. AI concierge


The AI concierge is the core assignment requirement.


Preserve and inspect the existing implementation.


Ensure it supports:
- Natural conversational assistance for first-time skydivers.
- Recommendations based on user preferences.
- Verified package information.
- Rich package cards with photos, prices and inclusions.
- Photos inside conversations.
- Genuine playable videos inside conversations.
- Interactive booking cards.
- Date selection.
- Explicit booking confirmation before persistence.
- Human support fallback.
- Grounded answers using verified company information.
- Honest handling of unknown information.


Use the existing chat SDK and AI provider architecture unless a verified technical problem requires a change.


Match the official monochrome design language.


The concierge should feel like a native part of Greedy Adventures rather than a generic chatbot template.


Use:
- Inter typography
- Clean white surfaces
- Black primary actions
- Subtle neutral borders
- Refined spacing
- Responsive chat layout
- Accessible controls
- Loading and streaming states
- Useful empty states
- Clear booking confirmation states


Do not use decorative gradients, orange or violet AI accents, sparkle icons, excessive shadows or generic AI styling.


## 10. Backend configuration


Inspect the existing environment configuration before requesting credentials.


Use the existing Gemini integration and Supabase architecture where appropriate.


If credentials are missing, provide the exact required environment variable names and instructions for obtaining them.


Ask me to configure the credentials locally in the appropriate ignored environment file.


Do not request that I paste secret keys into the conversation.


Do not invent API keys, database URLs or successful service connections.


Use free-tier services only.


Ensure:
- Server-only secrets remain server-side.
- Supabase Row Level Security is correctly configured.
- Database migrations are reproducible.
- Booking and callback requests are validated.
- Sensitive information is not logged.
- Public endpoints are appropriately rate-limited.
- Authenticated operations enforce ownership.


Do not run destructive database operations.


Do not modify an external production database.


## 11. Visual design rules


The official website is the visual source of truth.


Use:
- League Gothic editorial headings
- Inter body typography
- Authentic brand photographs
- Original monochrome color palette
- Correct logo variants
- Original pill-shaped buttons
- Original layout and responsive behavior


Do not creatively redesign the homepage.


Do not introduce unnecessary dependencies.


Do not use downloaded proprietary application bundles as the implementation.


Use only the assets necessary for this assignment and document their source.


## 12. Visual verification


After implementing the frontend:
- Run the local development server.
- Inspect the official website and localhost at identical viewport dimensions.
- Verify desktop at 1440px and 1920px.
- Verify mobile at 390px.
- Compare actual DOM dimensions and computed CSS.
- Capture full-page screenshots.
- Check all authentication pages and modals.
- Check the callback modal.
- Check navigation and footer links.
- Check the AI concierge on desktop and mobile.


Correct:
- Broken images
- Invisible logos
- Excessive dark overlays
- Overlapping text
- Incorrect spacing
- Incorrect card sizes
- Horizontal overflow
- Missing titles
- Broken links
- Incorrect responsive layouts


If the selected model cannot inspect screenshots, explicitly report that limitation.


Do not claim pixel-perfect visual accuracy without evidence.


## 13. Functional testing


Run:
- TypeScript checks
- ESLint
- Existing automated tests
- New tests for added functionality
- Production build


Test where credentials are available:
- Registration and login
- Password reset
- Session handling
- Booking ownership
- AI responses
- Rich package cards
- Date selection
- Explicit booking confirmation
- Database persistence
- Cancellation requests
- Callback requests
- Human support fallback


Distinguish mocked tests from genuine live integration tests.


Do not claim successful live functionality when credentials are missing.


## 14. Git and documentation


Inspect Git status before editing.


Preserve existing user changes and previous commit history.


Do not commit:
- Environment secrets
- API keys
- Session tokens
- Raw downloaded website archives
- Unnecessary third-party scripts
- Temporary browser data


Keep raw website reference archives locally and exclude them from Git.


Commit maintainable application code, relevant authorized assets, tests and AI workflow documentation.


Create meaningful separate commits for:
- Homepage replication
- Authentication and account functionality
- Contact and policy functionality
- AI concierge improvements
- Testing and documentation


Push verified changes to main.


Never force-push.


Update README with:
- Project overview
- Architecture
- Local setup instructions
- Required environment variables
- Database migration instructions
- AI model and chat SDK choices
- Implemented functionality
- Known limitations
- Remaining work


Do not deploy to Vercel without my explicit approval.


## 15. Execution priority


The assignment deadline is close.


Execute in this order:


1. Inspect existing code and downloaded references.
2. Record this prompt in the AI workflow log.
3. Correct the homepage using actual HTML and CSS references.
4. Verify and preserve the core AI concierge and booking workflow.
5. Identify missing Gemini and Supabase configuration.
6. Implement the callback modal.
7. Implement authentication and account functionality.
8. Implement legal pages and cancellation requests.
9. Run functional and visual verification.
10. Commit and push completed work.
11. Prepare the project for deployment.


Prioritize a fully working AI concierge and confirmed booking persistence over optional account features if time or model usage becomes limited.


Do not spend the entire session creating another planning document.


Begin implementation immediately.


If interrupted by usage limits, preserve completed coherent work and document exactly what remains.


At completion, report:
- Features completed
- Files modified
- Visual verification results
- Actual test results
- Required credentials and configuration
- Remaining limitations
- Commit hashes
- GitHub push status
- Deployment readiness


The goal is a faithful Greedy Adventures website recreation with a genuinely functional, polished AI skydiving concierge.


Start now.

continue
