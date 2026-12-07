# Configuration

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Public anon key |
| `SUPABASE_SERVICE_URL` | Yes | Supabase project URL (server-only) |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Service role key — server-only, never in browser |
| `NEXT_PUBLIC_APP_URL` | No | App URL, used for password-reset redirect (default `http://localhost:3000`) |

Create `.env.local` from `.env.local`:

```bash
cp .env.example .env.local
```

## App settings (per-business)

`app_settings` is a key/value store per business, editable on the Settings page. Add or edit keys directly in the UI; values are plain text.

Example uses: tax rate, receipt footer text, notification email, default currency.

## Theme

`next-themes` with `defaultTheme="system"` and `enableSystem`. Toggle light/dark/system from the topbar.

## Middleware

`src/lib/supabase/middleware.ts` protects:
- `/dashboard`, `/members`, `/plans`, `/payments`, `/attendance`, `/enquiries`, `/tasks`, `/settings` — require authentication.
- `/login`, `/signup`, `/reset-password` — redirect authenticated users to `/dashboard`.

## Role-based access

`profiles.role` is `owner` | `admin` | `staff`. The Settings page (business profile + app settings) is gated to owner/admin. RLS is the database-level enforcement for all data.