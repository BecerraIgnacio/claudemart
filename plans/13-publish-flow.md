# Plan 13 — Publish Flow

## Goal
Build `/publish` — the form where creators paste a GitHub repo URL to list their item. Multi-step: paste URL → validate → preview → confirm → live.

## Depends On
Plan 03 (validators), Plan 09 (auth), Plan 12 (GitHub API)

## Files

### `src/app/(dashboard)/layout.tsx` — Dashboard layout
- Requires authentication — redirects to login if not signed in
- Minimal sidebar or header with links: Dashboard, Publish, Create Bundle
- Server component that checks session

### `src/app/(dashboard)/publish/page.tsx`
- Server component wrapper
- Renders `PublishForm`

### `src/components/publish-form.tsx` — `"use client"`
Multi-step form:

**Step 1: Enter URL**
- Input field for GitHub repo URL
- "Validate" button
- On submit: POST to `/api/publish/validate`
- Shows loading spinner while validating
- Shows error if validation fails (repo not found, no manifest, invalid manifest)

**Step 2: Preview**
- Shows parsed manifest data: name, type, description, icon, tags, install command
- Uses `ManifestPreview` component
- "Confirm & Publish" button
- "Back" button to change URL

**Step 3: Success**
- "Your item is live!" message
- Link to the item detail page

### `src/components/manifest-preview.tsx`
- Props: parsed manifest data
- Card layout showing all manifest fields
- Icon preview (loaded from resolved GitHub URL)
- Tag badges
- Install command preview

### `src/app/api/publish/validate/route.ts`
- **POST** `{ repo_url: string }`
- Auth required
- Validates repo URL format
- Uses `validateRepo()` to check repo exists and has manifest
- Uses `fetchManifest()` to parse and validate manifest
- Uses `resolveIconUrl()` to generate icon URL
- Returns: `{ manifest, icon_url, owner, repo }` or `{ error }`
- Checks for duplicate: if item with same `repo_url` already exists, return error

### `src/app/api/publish/confirm/route.ts`
- **POST** `{ repo_url, manifest, icon_url }`
- Auth required
- Re-validates everything (don't trust client)
- Generates slug from name (lowercase, hyphenated, unique check)
- Creates item in database via `createItem()`
- Returns created item

### `src/lib/supabase/queries/items-mutations.ts`
- `createItem(supabase, data)` → `Item`
- `updateItem(supabase, itemId, data)` → `Item` (for future use)
- `deleteItem(supabase, itemId)` → `void` (for future use)
- `generateUniqueSlug(supabase, name)` → `string` (appends number if slug exists)

### `supabase/migrations/00012_rls_items_write.sql`
```sql
-- Authenticated users can insert items (as themselves)
CREATE POLICY "Users can insert own items"
  ON items FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

-- Users can update their own items
CREATE POLICY "Users can update own items"
  ON items FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id);

-- Users can delete their own items
CREATE POLICY "Users can delete own items"
  ON items FOR DELETE
  TO authenticated
  USING (auth.uid() = author_id);
```

## Slug Generation
- Take item name, lowercase, replace spaces/special chars with hyphens
- Remove consecutive hyphens
- If slug exists, append `-2`, `-3`, etc.
- Max length: 100 characters

## Files Created
- `src/app/(dashboard)/layout.tsx`
- `src/app/(dashboard)/publish/page.tsx`
- `src/components/publish-form.tsx`
- `src/components/manifest-preview.tsx`
- `src/app/api/publish/validate/route.ts`
- `src/app/api/publish/confirm/route.ts`
- `src/lib/supabase/queries/items-mutations.ts`
- `supabase/migrations/00012_rls_items_write.sql`

## Verification
```bash
npm run type-check
npm run dev
# Sign in → go to /publish
# Paste a valid repo URL with marketplace.json → preview appears
# Confirm → item created → redirected to item page
# Try invalid URL → error message
# Try repo without marketplace.json → error message
# Try duplicate repo → error message
# Sign out → /publish redirects to login
```
