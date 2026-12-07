# Database

Gym Management CRM uses Supabase (PostgreSQL). All data is scoped per business via `business_id` and protected by Row Level Security (RLS).

## Tables

| Table | Purpose |
|-------|---------|
| `businesses` | One row per gym installation |
| `profiles` | Auth users extended with `business_id` and `role` (owner/admin/staff) |
| `membership_plans` | Membership plans offered by a business |
| `members` | Gym members |
| `memberships` | Member subscription records (plan, start/end dates, status) |
| `payments` | Member payments |
| `attendance` | Member check-ins / check-outs |
| `enquiries` | Customer leads |
| `follow_up_tasks` | Follow-up tasks linked to enquiries/members |
| `app_settings` | Per-business key/value settings |

## Business scoping & RLS

Every table has RLS enabled. Policies are scoped to `current_user_business_id()`, which reads `profiles.business_id` for `auth.uid()`.

- Tables with a `business_id` column (`businesses`, `profiles`, `membership_plans`, `members`, `enquiries`, `app_settings`) filter directly on `business_id`.
- Tables without `business_id` (`memberships`, `payments`, `attendance`, `follow_up_tasks`) enforce isolation via joins to `members`/`enquiries`.

## Migrations (apply in order)

1. `supabase/migrations/001_initial_schema.sql` — core schema, RLS policies, indexes, `current_user_business_id()` helper, `updated_at` triggers.
2. `supabase/migrations/002_settings.sql` — `app_settings` table + policy + trigger.
3. `supabase/migrations/003_interested_status.sql` — adds "interested" to the `enquiries` status check constraint.

## Seed data

`supabase/seed.sql` creates a demo business ("IronPulse Fitness"), three membership plans, five members (mix of active/inactive/suspended), memberships (one expired, one active, one expiring soon), payments, attendance, enquiries, and follow-up tasks. Run against your project after migrations.

## Types

TypeScript types live in `src/types/database.ts` (Supabase `Database` type). `app_settings` is included. The `enquiries` `Update` type includes "interested".

## Helper function

`current_user_business_id()` returns the authenticated user's business id from `profiles`. Used by RLS policies.