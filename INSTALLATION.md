# Installation

Gym Management CRM — Next.js 16 + Supabase.

## 1. Prerequisites

- Node.js 18+ (npm, yarn, pnpm, or bun)
- A Supabase project with PostgreSQL
- Git

## 2. Clone and install dependencies

```bash
git clone <repository>
cd digital-product
npm install
```

## 3. Environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your Supabase project credentials (from Supabase Dashboard → Project Settings → API):

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key (safe in browser) |
| `SUPABASE_SERVICE_URL` | Supabase project URL (server-only) |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key — **never** expose in frontend |
| `NEXT_PUBLIC_APP_URL` | App URL, e.g. `http://localhost:3000` |

## 4. Database setup

Apply the migrations in order, then seed:

1. `supabase/migrations/001_initial_schema.sql` — core schema (businesses, profiles, plans, members, memberships, payments, attendance, enquiries, follow_up_tasks) + RLS.
2. `supabase/migrations/002_settings.sql` — `app_settings` table.
3. `supabase/migrations/003_interested_status.sql` — adds "interested" lead status.
4. `supabase/seed.sql` — demo business, plans, members, payments, enquiries, tasks.

Use the Supabase SQL Editor (or `psql`) to run each file against your project.

After seeding, create your first account via `/signup`. The signup flow bootstraps a business + owner profile automatically.

## 5. Run the dev server

```bash
npm run dev
```

Open http://localhost:3000. You'll be redirected to `/login` until authenticated.

## 6. Verify

- `npm run build` — production build (TypeScript strict check included)
- `npm run lint` — ESLint
- `npm run test` — vitest suite

## 7. Production build

```bash
npm run build
npm run start
```

See `DEPLOYMENT.md` for hosting guidance.