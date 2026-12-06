# Project brief

Greedy Adventures AI Skydiving Booking Assistant. Three-day take-home for the Full-Stack AI Intern role.

## Product

Recreate the public homepage at https://greedyadventures.com, and add a custom chat that helps a first-time skydiver understand real packages and request a jump.

The assistant may show package cards (verified photo, price, inclusions), inline photos, and playable video. Booking uses a date picker and a separate confirmation step. The database write happens only after that confirmation.

Answers stay inside verified company information. If the corpus does not contain the answer, the assistant says so and offers a person at the company. It does not invent a price, a package, a photo, a free slot, or a completed reservation.

## Constraints that are already fixed

- Next.js, deployed on Vercel
- A real model, called from the server
- A real database
- An open-source chat SDK, chosen only after a written comparison
- Strong typing, small modules, validated server input
- Free-tier services and few dependencies where they still meet the assignment

## Constraints that are not decided

Model vendor, database product, chat SDK, how media is referenced, and whether a requested date can ever be checked against live availability. Those stay open until research notes and decision records exist. Nothing in this brief is a substitute for reading the live site.

## Users

A first-time skydiver on a phone or a laptop, comparing packages and asking what a jump includes. A reviewer will also read the code, the prompt log, and the decision records.

## Out of scope until the site says otherwise

Payments, accounts, live inventory, and any claim that a jump is booked solid. The first version stores an explicit request.

## Current phase

Foundation documents only. No application code. The next phase starts after approval.
