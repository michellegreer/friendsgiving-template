# Friendsgiving Template

A reusable **AI-customizable potluck RSVP app** with Next.js, Supabase and Vercel. Starts with no event details, guests, dishes or RSVPs.

## Why use it?

Friendsgiving apps cost money, and Google Docs are boring. With this app, you can customize how you'd like the page to look, who you want to come, as well as what you want people to bring (appetizer, side dish, dessert, etc). When your friends RSVP, everyone can see what others are bringing as well as comment on the page. 

## How to get started with your AI coding agent

Connect this GitHub repository to an AI coding agent (ChatGPT, Codex, Claude Code, etc.). Paste:

> Customize this Friendsgiving template. My event title is [TITLE], date/time [DATE/TIME], address [ADDRESS], hosted by [HOSTS]. Guest households: [NAMES]. Dishes and number of available spots: [DISHES/SLOTS]. Follow AGENTS.md and README.md. Make a private customized copy, configure a new Supabase project and help me deploy to Vercel. Keep private data and codes out of public Git history. Explain which steps require my action.



## Setup

1. Create a private copy of this template and run `npm install`.
2. Ask your coding agent to collect your event details, guest households, dishes and slot counts. Populate `lib/event.ts` only in your private copy.
3. Create a new Supabase project and apply `supabase/schema.sql`. All tables start empty.
4. Insert only the dishes supplied by the owner into public.dishes, matching the configured IDs and slots.
5. Copy `event-input.example.json` to ignored `event-input.json`, populate the supplied households, and run `node scripts/generate-invites.mjs`. Apply the generated private-guests.sql to the new database. Send each guest their own code privately.
6. Configure SUPABASE_URL, SUPABASE_SECRET_KEY and SESSION_SECRET as server-only environment variables. Generate the session secret with `openssl rand -hex 32`. Never commit secrets or invitation codes.
7. Run typecheck and build, test sign-in, RSVP updates, comments and concurrent dish claims in a separate test database, and deploy to Vercel. Add rate limits, bot protection and spend alerts before sharing.
8. Verify the production RSVP table is empty before sending invitations.

## Privacy

Event details and individual RSVPs are visible only to signed-in invitees. Each household can update only its own RSVP. Sessions expire after 24 hours. Rotating SESSION_SECRET invalidates sessions. Supabase RLS denies anonymous access; the server handles validated submissions and atomic dish claims. Keep the personalized repository private. Never copy data or credentials from another event.

The bundled illustration is generic and can be replaced with artwork you have permission to distribute.
