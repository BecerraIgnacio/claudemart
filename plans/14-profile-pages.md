# Plan 14 — Profile Pages

## Goal
Build `/profile/[username]` — public creator profile with bio, links, stats, and published items. Edit capability for own profile.

## Depends On
Plan 05 (queries), Plan 06 (item-card), Plan 09 (auth for edit)

## Files

### `src/app/(main)/profile/[username]/page.tsx` — Server component
- Fetches user by username via `getUserByUsername()`
- Fetches user's items via `getItemsByAuthor()`
- Calculates total votes across all items
- If not found, `notFound()`
- `generateMetadata` for SEO
- If viewing own profile (logged in user matches), show edit button

### `src/app/(main)/profile/[username]/loading.tsx`
- Skeleton layout: avatar, name, bio, item grid

### `src/app/(main)/profile/[username]/not-found.tsx`
- "User not found" message

### `src/components/profile-header.tsx`
- Props: `user: User`, `totalVotes: number`, `itemCount: number`, `isOwner: boolean`
- Large avatar (96x96), display name, @username
- Bio text (if set)
- Links: website (external), GitHub profile (external)
- Stats: published items count, total votes received
- If `isOwner`: "Edit Profile" button

### `src/components/profile-items.tsx`
- Props: `items: ItemWithAuthor[]`
- Section title: "Published Extensions"
- Reuses `ItemGrid` from browse page
- Shows `EmptyState` if no items ("No published extensions yet")

### `src/components/edit-profile-form.tsx` — `"use client"`
- Modal or slide-over panel triggered by "Edit Profile" button
- Fields: display name, bio (textarea), website URL
- Validates with `updateProfileSchema`
- On submit: PATCH to `/api/profile`
- Success: close modal, refresh page data

### `src/app/api/profile/route.ts`
- **PATCH** — Update profile
  - Auth required
  - Body validated with `updateProfileSchema`
  - Only updates the authenticated user's row
  - Returns updated user

### `supabase/migrations/00013_rls_users_update.sql`
```sql
-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
```

## Files Created
- `src/app/(main)/profile/[username]/page.tsx`
- `src/app/(main)/profile/[username]/loading.tsx`
- `src/app/(main)/profile/[username]/not-found.tsx`
- `src/components/profile-header.tsx`
- `src/components/profile-items.tsx`
- `src/components/edit-profile-form.tsx`
- `src/app/api/profile/route.ts`
- `supabase/migrations/00013_rls_users_update.sql`

## Verification
```bash
npm run type-check
npm run dev
# Visit /profile/[seeded-username] → profile loads with items
# Visit /profile/nonexistent → 404
# Sign in → visit own profile → "Edit Profile" button visible
# Edit profile → save → data updates
# Visit other user's profile → no edit button
```
