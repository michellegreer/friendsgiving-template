# AI assistant instructions

Help the user create a private, customized potluck RSVP app from this generic public template.
Read README.md first.
1. Collect event title, date, time, address, hosts, household names, dishes and slot counts.
2. Change lib/event.ts; retain unique stable guest/dish IDs and do not put real household details in a PUBLIC repository.
3. Copy event-input.example.json to untracked event-input.json, synchronizing the guest IDs.
4. In a NEW Supabase project, apply supabase/schema.sql. Seed public.dishes using exactly the configured IDs, names, and slots.
5. Run node scripts/generate-invites.mjs locally. Apply private-guests.sql to Supabase and securely share each code with the correct household. Do not commit codes or paste them into chats.
6. Configure SUPABASE_URL and SUPABASE_SECRET_KEY on the server only; never expose secret key to browsers.
7. Run npm install, npm run typecheck, npm run build and test valid/invalid invitations, updates and full dish slots.
8. Deploy to Vercel or equivalent. Set bot protection, rate limits and spend alerts before public exposure.
9. Warn that event address is visible on the deployed page even if GitHub source is private; use hosting access protection for private residential events.
10. Never modify the original friendsgiving repository or production data.

Use SESSION_SECRET (random 32+ characters) server-side. Keep event data out of client bundles and behind the invite session. Preserve the People coming list, extras and comments. Use a fresh database for this schema.
