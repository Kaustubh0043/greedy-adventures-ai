# 006 — Live services, Vercel deployment and verification

Date: 2026-12-08
Source: OpenCode (DeepSeek V4.1 Flash Free)
Status: recorded

This phase connected the existing build to a real Supabase project, Google OAuth
and a Gemini key, deployed it to Vercel, and recorded the live results. Secrets
pasted by the user are redacted here and were only written to the git-ignored
`.env.local` or the Vercel dashboard.

## Prompts, in order

> what do we need now supabseB google OAuth gemini api key what else?

> tell me in detail from where to get the supabase URL ANON ROLE keys and how to run migrations files and then authentication also how to do that how to get gemini key google auth tell me everything in detail

> SUPABASE
>
> NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
>
> NEXT_PUBLIC_SUPABASE_ANON_KEY=<publishable key>
>
> SUPABASE_SERVICE_ROLE_KEY=<secret key>
>
> SUPABASE_URL=https://<project-ref>.supabase.co
>
> NEXT_PUBLIC_ENABLE_GOOGLE_AUTH=false

> now the migration files right? then configure authentication then email provider then smtp then google oauth then gemini api key

> SMTP resend needs domain we dont have domain we will do one by one first domain on vercel and others

> 2a done and 2b i choose turn off confirm email temporarily

> google done - https://<project-ref>.supabase.co/auth/v1/callback
>
> gemini api key - <redacted>

> we want all users to sign in using google so for that we need our domain of vercel we will do that first and then i will test it and tell you whats wrong ok

> how to deploy it on vercel

> all the environment variables are added but we cant select all 3 ick Production, Preview, and Development):

> what to do here

> https://greedy-adventures-ai-ashen.vercel.app/

> the supabase URL configuration is remaining how to do that

> yes working

> Google-only UI, docs update, or domain/SMTP? are those necessary?

> as this is 1 day assesment so no need to change keys and all now the project will get close after 1 day so go for the remaining things now

## Outcome

- Both migrations applied to the assessment Supabase project and verified with a
  real booking and callback round-trip.
- Email confirmation temporarily disabled for the assessment; SMTP deferred
  because no custom domain is available.
- Email/password and Google auth verified locally and on the Vercel deployment.
  The signed-in Google account reports `Sign-in method: google`.
- Gemini free-text answers verified through `/api/chat`.
- Supabase Site URL and redirect URLs set for both `localhost:3000` and the
  Vercel production origin.
- Remaining gaps are recorded in
  `ai-log/notes/2026-12-08-live-services.md`.
