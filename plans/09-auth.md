# Plan 09 — Auth (GitHub OAuth)

## Goal
Implement GitHub OAuth via Supabase Auth. Login/logout in nav. Session middleware. Client-side `useUser` hook. This unlocks all interactive features.

## Depends On
Plan 01 (UI primitives), Plan 05 (Supabase client)

## Setup
- Configure GitHub OAuth app in GitHub Developer Settings
- Add callback URL: `{SITE_URL}/auth/login/callback`
- Enable GitHub provider in Supabase Dashboard → Auth → Providers
- Add `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` to `.env.local`

## Files

### `src/middleware.ts` — Next.js middleware
- Refreshes the Supabase auth session on every request
- Uses `src/lib/supabase/middleware.ts` helper

### `src/lib/supabase/middleware.ts`
- Creates a Supabase server client with cookie handling
- Calls `supabase.auth.getUser()` to refresh the session
- Handles cookie set/delete for session management

### `src/app/(auth)/login/callback/route.ts`
- GET handler for OAuth callback
- Exchanges the `code` param for a session
- On first login: creates/updates the `users` table row from GitHub profile data
- Redirects to `/` (or to a `next` param if provided)

### `src/components/auth-button.tsx` — `"use client"`
- If not logged in: "Sign in with GitHub" button
- Calls `supabase.auth.signInWithOAuth({ provider: 'github' })`

### `src/components/user-menu.tsx` — `"use client"`
- If logged in: avatar dropdown with links
  - Profile (`/profile/[username]`)
  - Dashboard (`/dashboard`)
  - Publish (`/publish`)
  - Sign out
- Uses `useUser` hook

### `src/lib/hooks/use-user.ts` — `"use client"` hook
- Subscribes to `supabase.auth.onAuthStateChange`
- Returns `{ user, loading }` where `user` is our `User` type (not Supabase auth user)
- Fetches the full user profile from `users` table on auth change

### `supabase/migrations/00008_rls_auth.sql`
- RLS policy: votes table readable only for authenticated users (or public — depends on design)
- Function to get current user ID: `auth.uid()`

### Update `src/app/(main)/layout.tsx`
- Add `AuthButton` or `UserMenu` to the navigation header (conditionally)

## Auth Flow
1. User clicks "Sign in with GitHub"
2. Redirected to GitHub OAuth consent screen
3. GitHub redirects back to `/auth/login/callback?code=...`
4. Callback exchanges code for session, upserts user in `users` table
5. User redirected to home, nav shows avatar dropdown

## User Upsert Logic (in callback)
```ts
// Get GitHub user data from Supabase auth
const { data: { user: authUser } } = await supabase.auth.getUser()
const githubProfile = authUser.user_metadata

// Upsert into users table
await supabase.from('users').upsert({
  id: authUser.id,
  github_id: githubProfile.provider_id,
  username: githubProfile.user_name,
  display_name: githubProfile.full_name || githubProfile.user_name,
  avatar_url: githubProfile.avatar_url,
  github_url: `https://github.com/${githubProfile.user_name}`,
}, { onConflict: 'github_id' })
```

## Files Created
- `src/middleware.ts`
- `src/lib/supabase/middleware.ts`
- `src/app/(auth)/login/callback/route.ts`
- `src/components/auth-button.tsx`
- `src/components/user-menu.tsx`
- `src/lib/hooks/use-user.ts`
- `supabase/migrations/00008_rls_auth.sql`

## Files Modified
- `src/app/(main)/layout.tsx` (add auth UI to nav)

## Verification
```bash
npm run type-check
npm run dev
# Click "Sign in with GitHub" → redirected to GitHub → back to app
# Verify user appears in nav (avatar, dropdown)
# Sign out → nav shows "Sign in" button again
# Check users table in Supabase Studio — row created
```
