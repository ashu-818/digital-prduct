# Deployment

## Vercel (recommended)

1. Push the repo to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Add the environment variables from `.env.example` (see `CONFIGURATION.md`) in **Project Settings → Environment Variables**.
   - Mark `SUPABASE_SERVICE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as sensitive (they are server-only).
4. Deploy. Vercel detects Next.js and runs `next build` automatically.

## Other platforms (Docker / self-hosted)

Build and run:

```bash
npm run build
npm run start
```

The app listens on port 3000 by default. Set `PORT` to override.

## Database

Migrations are **not** applied automatically by the app. Apply them to your production Supabase project before first deploy:

```bash
# via Supabase SQL Editor, in order
supabase/migrations/001_initial_schema.sql
supabase/migrations/002_settings.sql
supabase/migrations/003_interested_status.sql
supabase/seed.sql   # optional demo data
```

## Environment checklist

- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — required by browser + server.
- `SUPABASE_SERVICE_URL` / `SUPABASE_SERVICE_ROLE_KEY` — required for server actions (bootstrap).
- `NEXT_PUBLIC_APP_URL` — used for password-reset redirect.

## Notes

- Row Level Security (RLS) is enforced in the database; the frontend relies on authenticated sessions.
- The service-role key bypasses RLS and must never be committed or exposed to the client.