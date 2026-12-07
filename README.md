# Gym Management CRM

A Next.js 16 gym/fitness studio management CRM built with React 19, Tailwind CSS 4, shadcn/ui (@base-ui/react), Supabase (PostgreSQL + RLS), zod + react-hook-form, recharts, jspdf, papaparse, sonner, and vitest.

## Features

- **Authentication:** Login, signup (bootstraps a business + owner profile), password reset.
- **Dashboard:** Stat cards (total members, active/expired/expiring memberships, revenue, overdue payments, pending enquiries, today check-ins), revenue line chart, membership pie chart.
- **Members:** List, search, filter by status, add/edit/delete, CSV export, dedicated profile page (`/members/[id]`) with membership/payment/attendance history and membership assignment.
- **Membership Plans:** CRUD, toggle active/inactive.
- **Payments:** List, status filter, record/edit/delete, member selection dropdown, CSV export, PDF receipt download (jspdf).
- **Attendance:** Check-in/check-out (active members only), attendance list.
- **Enquiries (Leads):** CRUD with status pipeline (new → contacted → interested → converted/lost).
- **Follow-up Tasks:** CRUD, status changes, overdue highlighting.
- **Settings:** Business profile edit, per-business key/value app settings.
- **Security:** Row Level Security (RLS) scopes all data per business; service-role key is server-only; middleware protects dashboard routes.

## Getting Started

### Prerequisites

- Node.js 18+
- A Supabase project (PostgreSQL) — see `DATABASE.md` for the schema and migrations.

### 1. Install

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

Set at minimum:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

`SUPABASE_SERVICE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are server-only and never exposed to the browser.

### 3. Set up the database

Apply the migrations in `supabase/migrations` in order (001, 002, 003), then load `supabase/seed.sql` for demo data:

```bash
# via the Supabase SQL Editor or psql
psql -f supabase/migrations/001_initial_schema.sql
psql -f supabase/migrations/002_settings.sql
psql -f supabase/migrations/003_interested_status.sql
psql -f supabase/seed.sql
```

See `DATABASE.md` for full details.

### 4. Run

```bash
npm run dev
# open http://localhost:3000
```

The first visit redirects to `/login` (or `/signup` to create your business account). Protected routes (`/dashboard`, `/members`, …) require authentication.

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run test` | vitest test suite |

## Project structure

```
src/app/             Next.js App Router pages (+ server actions)
src/components/      UI components (shell, layout, feature modules, ui primitives)
src/hooks/           useUser, useSupabaseAuth, useBusiness
src/lib/             Supabase clients, helpers, utils
supabase/migrations/ SQL migrations (001, 002, 003)
supabase/seed.sql    Demo data
```

## Documentation

- `INSTALLATION.md` — step-by-step install
- `DEPLOYMENT.md` — production deployment
- `DATABASE.md` — schema, migrations, RLS
- `CONFIGURATION.md` — environment variables & app settings
- `TROUBLESHOOTING.md` — common issues

## License

MIT — see `LICENSE.md`.