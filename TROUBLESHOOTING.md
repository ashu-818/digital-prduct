# Troubleshooting

## Build / type errors

**`npm run build` fails with type errors**
- Ensure all migrations are applied and `src/types/database.ts` matches the schema.
- Run `npx tsc --noEmit` to see type errors directly.

## Runtime / database

**"Insert failed: new row violates row-level security policy"**
- Confirm the insert includes `business_id` where required (`members`, `membership_plans`, `enquiries`) or that the row is reachable via a business-scoped join (`memberships`, `payments`, `attendance`, `follow_up_tasks`).
- Confirm the user has a `profiles` row with a `business_id`.

**"Business profile not found" when adding a member/plan/enquiry**
- `useBusiness()` reads the first business. Ensure the authenticated user's profile has a `business_id` pointing to an existing business.

**Payments rejected by RLS**
- Payments are isolated via the `member_id` → `members` → `business_id` join. The member must belong to the user's business.

## Authentication

**Redirect loop between `/login` and `/dashboard`**
- Middleware redirects unauthenticated users to `/login` and authenticated users away from auth routes. Confirm your Supabase cookies are set and `NEXT_PUBLIC_SUPABASE_URL`/`ANON_KEY` are correct.

**Signup bootstrap fails**
- Requires `SUPABASE_SERVICE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (server-only). Missing credentials throw an error from `bootstrapFirstUser`.

## Tests

**`npm run test` fails with "Cannot find package '@testing-library/dom'"**
- `@testing-library/jest-dom` was imported but `@testing-library/dom` isn't installed. `src/test/setup.ts` no longer imports jest-dom; the helper tests use plain vitest assertions.

**Tests can't resolve `@/` imports**
- `vitest.config.ts` resolves `@` to `src/`.

## Lint

Lint reports `no-explicit-any` errors across feature components. These come from untyped Supabase query results (the codebase convention) and do not block `next build` or tests. Genuine quick bugs (unused imports, `prefer-const`, set-state-in-effect) have been fixed where they appeared.