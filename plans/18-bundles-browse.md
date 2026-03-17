# Plan 18 — Bundles: Browse

## Goal
Build `/bundles` (list all bundles) and `/bundle/[slug]` (bundle detail with included items and combined install command).

## Depends On
Plan 06 (item-card), Plan 17 (bundles API/queries)

## Files

### `src/app/(main)/bundles/page.tsx` — Server component
- Fetches all bundles via `getBundles()`
- Grid of BundleCards
- Shows EmptyState if no bundles

### `src/app/(main)/bundles/loading.tsx`
- Skeleton grid of bundle cards

### `src/app/(main)/bundle/[slug]/page.tsx` — Server component
- Fetches bundle by slug via `getBundleBySlug()`
- If not found, `notFound()`
- `generateMetadata` for SEO
- Renders BundleDetail

### `src/app/(main)/bundle/[slug]/loading.tsx`
- Skeleton layout

### `src/app/(main)/bundle/[slug]/not-found.tsx`
- "Bundle not found" with link to /bundles

### `src/components/bundle-card.tsx`
- Props: `bundle` (with author info and item count)
- Shows: name, description (truncated), item count, author avatar + username
- Link to `/bundle/[slug]`

### `src/components/bundle-detail.tsx`
- Props: `bundle: BundleWithItems`
- Header: name, description, author (link to profile), created date
- Item list: grid of ItemCards (reuse from browse)
- Combined install command: all items' install commands joined, with CopyButton
- If empty: "No items in this bundle yet"

## Layout — Bundle Detail
```
┌──────────────────────────────────────┐
│  Bundle Name                         │
│  Description text...                 │
│  by @username · 5 items · Mar 2026   │
├──────────────────────────────────────┤
│  Install All                         │
│  ┌────────────────────────┐          │
│  │ claude install a && \  │ [Copy]   │
│  │ claude install b && \  │          │
│  │ claude install c       │          │
│  └────────────────────────┘          │
├──────────────────────────────────────┤
│  Included Items                      │
│  [ItemCard] [ItemCard] [ItemCard]    │
└──────────────────────────────────────┘
```

## Navigation
- Add "Bundles" link to the main layout nav header

## Files Created
- `src/app/(main)/bundles/page.tsx`
- `src/app/(main)/bundles/loading.tsx`
- `src/app/(main)/bundle/[slug]/page.tsx`
- `src/app/(main)/bundle/[slug]/loading.tsx`
- `src/app/(main)/bundle/[slug]/not-found.tsx`
- `src/components/bundle-card.tsx`
- `src/components/bundle-detail.tsx`

## Files Modified
- `src/app/(main)/layout.tsx` (add Bundles nav link)

## Verification
```bash
npm run type-check
npm run dev
# Visit /bundles → shows bundle cards (or empty state)
# Click bundle → /bundle/[slug] → detail with items
# Copy combined install command → clipboard has all commands
# Non-existent slug → 404
```
