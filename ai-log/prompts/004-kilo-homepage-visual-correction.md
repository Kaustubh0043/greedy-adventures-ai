# Kilo Code — Greedy Adventures Homepage Visual Correction

User prompt (verbatim): Greedy Adventures — Homepage Visual Correction

Task: Correct existing homepage to match official website (greedyadventures.com) without rebuilding or breaking functionality.

Required corrections:
1. Navbar: transparent navigation, white logo, original nav alignment, Sign in button
2. Hero: immersive height, photograph positioning, centered heading/subtitle, Destinations and Learn buttons, scroll indicator
3. Destination cards: portrait cards, image overlays, country flags, destination names, altitude, verified starting prices
4. Why Greedy Adventures: four-feature layout with icons, titles, descriptions
5. First jump packages: compact product cards with duration badges, typography, inclusions, prices, borders, country indicators
6. Training courses: compact A License and AFF course cards
7. Memories: portrait video carousel with thumbnails, country badges, descriptions, navigation, playable video
8. Blog: article card dimensions, image proportions, typography, spacing
9. Contact: full-width skydiving background, stacked editorial heading, description, Ask us anything button connected to concierge
10. Footer: dark multi-column layout, white logo, nav links, copyright row

Design: League Gothic headings, Inter body. Monochrome brand. No gradients/orange/violet/sparkle/SaaS styling/animations. No invented prices/media.
Protect: AI concierge, chat API, booking workflow, Supabase, migrations, knowledge dataset, security, tests.

Workflow logging: Record prompt verbatim in ai-log/prompts/, update prompt-log.md with timestamp/Kilo/Auto Free model, preserve previous entries, record Kilo as supplementary agent after previous agents reached limits.

Visual verification: Run local app, inspect at identical viewports (1440px, 1920px desktop, 390px mobile), capture full-page screenshots, save to ai-log/references/.

Testing: Run typecheck, ESLint, tests, production build. Preserve chat launcher and booking.

Git: meaningful commits, push to main, never force-push, no secrets.

Agent note: Kilo is a supplementary coding agent used after previous agents reached usage limits.
