# Plan 17 — Bundles: API

## Goal
Create the API layer for bundles: CRUD + add/remove items. Backend only, no UI.

## Depends On
Plan 05 (Supabase queries), Plan 09 (auth)

## Files

### `src/app/api/bundles/route.ts`
- **GET** — List all bundles
  - Public, no auth required
  - Includes author info and item count
  - Sorted by newest first
  - Pagination via `?page=&limit=`
- **POST** — Create a bundle
  - Auth required
  - Body validated with `createBundleSchema`
  - Generates unique slug from name
  - Returns created bundle

### `src/app/api/bundles/[id]/route.ts`
- **GET** — Get bundle detail with included items and author
- **PATCH** — Update name/description
  - Auth required, must be bundle author
- **DELETE** — Delete bundle
  - Auth required, must be bundle author
  - Cascades to bundle_items

### `src/app/api/bundles/[id]/items/route.ts`
- **POST** — Add item to bundle
  - Auth required, must be bundle author
  - Body: `{ item_id: string }`
  - Validates item exists
  - Returns updated bundle
- **DELETE** — Remove item from bundle
  - Auth required, must be bundle author
  - Body: `{ item_id: string }`
  - Returns updated bundle

### `src/lib/supabase/queries/bundles.ts`
```ts
// List bundles with author and item count
getBundles(supabase, { page?, limit? }) → { bundles: BundleWithMeta[], total: number }

// Get single bundle with items and author
getBundleBySlug(supabase, slug) → BundleWithItems | null
getBundleById(supabase, id) → BundleWithItems | null

// Mutations
createBundle(supabase, { name, description, author_id }) → Bundle
updateBundle(supabase, bundleId, { name?, description? }) → Bundle
deleteBundle(supabase, bundleId) → void

// Bundle items
addItemToBundle(supabase, bundleId, itemId) → void
removeItemFromBundle(supabase, bundleId, itemId) → void
getBundlesByAuthor(supabase, authorId) → Bundle[]
```

### `supabase/migrations/00015_rls_bundles.sql`
```sql
-- Authenticated users can create bundles
CREATE POLICY "Users can insert own bundles"
  ON bundles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

-- Users can update own bundles
CREATE POLICY "Users can update own bundles"
  ON bundles FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id);

-- Users can delete own bundles
CREATE POLICY "Users can delete own bundles"
  ON bundles FOR DELETE
  TO authenticated
  USING (auth.uid() = author_id);

-- Bundle items: author of the bundle can manage
CREATE POLICY "Bundle authors can insert items"
  ON bundle_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM bundles WHERE id = bundle_id AND author_id = auth.uid())
  );

CREATE POLICY "Bundle authors can delete items"
  ON bundle_items FOR DELETE
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM bundles WHERE id = bundle_id AND author_id = auth.uid())
  );
```

## Slug Generation
Same logic as item slugs in Plan 13 — lowercase, hyphenated, unique.

## Files Created
- `src/app/api/bundles/route.ts`
- `src/app/api/bundles/[id]/route.ts`
- `src/app/api/bundles/[id]/items/route.ts`
- `src/lib/supabase/queries/bundles.ts`
- `supabase/migrations/00015_rls_bundles.sql`

## Verification
```bash
npm run type-check
# Test via curl or API client:
# POST /api/bundles → creates bundle
# GET /api/bundles → lists bundles
# POST /api/bundles/[id]/items → adds item
# DELETE /api/bundles/[id]/items → removes item
# PATCH /api/bundles/[id] → updates
# DELETE /api/bundles/[id] → deletes
```
