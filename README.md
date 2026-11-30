# Friendsgiving Template

A reusable **AI-customizable potluck RSVP app** with Next.js, Supabase and Vercel. This starter uses a "Peanuts" theme and fonts, as well as fictional guest names, dishes and address which you can easily change. 

## Why use it?

Friendsgiving apps cost money, and Google Docs are boring. With this app, you can customize how you'd like the page to look, who you want to come, as well as what you want people to bring (appetizer, side dish, dessert, etc). When your friends RSVP, everyone can see what others are bringing as well as comment on the page. 

## How to get started with your AI coding agent

Connect this GitHub repository to an AI coding agent (ChatGPT, Codex, Claude Code, etc.). Paste:

> Customize this Friendsgiving template. My event title is [TITLE], date/time [DATE/TIME], address [ADDRESS], hosted by [HOSTS]. Guest households: [NAMES]. Dishes and number of available spots: [DISHES/SLOTS]. Follow AGENTS.md and README.md. Make a private customized copy, configure a new Supabase project and help me deploy to Vercel. Keep private data and codes out of public Git history. Explain which steps require my action.

**Important:** The template can be public. Keep your *personalized* repository private if it contains real guest names or a home address. A private repository does not hide an address on a publicly deployed website.

## Setup

1. Create a private copy of this repository; install Node.js and run `npm install`.
2. Edit `lib/event.ts` with title, date, address, host, guest households and dishes. Use stable unique IDs for each household and dish.
3. Create a **new** Supabase project. Run `supabase/schema.sql` in the SQL Editor. Never run against existing event data.
4. Insert dishes matching the IDs in `lib/event.ts`, for example:

```sql
insert into public.dishes(id,name,slots) values
('potatoes','Mashed potatoes',1),
('stuffing','Stuffing',2),
('greens','Green beans',2),
('dessert','Dessert',2);
```

5. Generate private invitation codes:

```sh
cp event-input.example.json event-input.json
# Edit event-input.json to match the guest households in lib/event.ts.
node scripts/generate-invites.mjs
```

This writes `private-invites.json` (individual guest codes) and `private-guests.sql` (apply in Supabase SQL Editor). Both are ignored by Git. Send each guest only their own code privately. Rerunning the generator and applying its SQL rotates existing codes.

6. Copy `.env.example` to `.env.local` and fill `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from the new Supabase project. **Only use the server-side secret key in server environment variables; never commit it or prefix it with NEXT_PUBLIC_.**
7. Run `npm run typecheck`, `npm run build`, `npm run dev` and open http://localhost:3000.
8. Deploy on Vercel with the same server-side environment variables.
9. **Before distributing the URL**, add rate limiting and bot protection for the RSVP endpoint plus hosting spend/usage alerts; test valid and invalid codes, dish exhaustion, simultaneous submissions and RSVP updates.

## Security model

- Supabase tables have RLS enabled and no anonymous read/write policies.
- Privileged server-side Supabase credentials stay on the server.
- A restricted stored procedure checks a per-household cryptographically random 32-byte invitation code against its SHA-256 digest.
- Claims are serialized in the transaction to avoid exceeding dish slot limits.
- Only aggregate RSVP numbers are rendered publicly, although the household selector intentionally exposes the configured household names.
- Invite codes are bearer credentials, not user accounts. A code holder can update that household's RSVP.
- The page renders the configured address to visitors; restrict deployment access if the event location is private.
- This is a starter, **not a security audit**. Add request rate limiting and bot protection before public deployment.

## Files

| File | Purpose |
| --- | --- |
| `AGENTS.md` | AI customization guidelines |
| `lib/event.ts` | Event details, households and dishes |
| `app/page.tsx` | Event UI and aggregate totals |
| `app/RsvpForm.tsx` | RSVP form |
| `app/actions.ts` | Server-side validation and submission |
| `lib/supabase.ts` | Server-only DB client |
| `supabase/schema.sql` | Restricted RLS tables and atomic RSVP SQL function |
| `scripts/generate-invites.mjs` | Generate guest codes without committing them |
| `event-input.example.json` | Fictional input example |

The original `friendsgiving` repository remains untouched.


## Invitation privacy and social RSVPs

Guests enter their unique invite code before seeing the event address, guest list, dishes, extras and comments. The signed session identifies their household; they can update their own RSVP. Set `SESSION_SECRET` in local and hosting environment variables using `openssl rand -hex 32`. Sessions expire after 24 hours; rotating this secret revokes all sessions. Apply the schema in a fresh database, not over existing event data. The bundled illustration is a generic placeholder; replace it with artwork you have rights to distribute. Add rate limiting before launch.
