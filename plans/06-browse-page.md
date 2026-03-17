# Plan 06 — Browse Page

## Goal
Build `/browse` — the primary discovery surface. Server-side data fetching, item card grid, filters (type, tags), sorting, text search. URL search params for bookmarkable state.

## Depends On
Plan 01 (UI primitives), Plan 02 (constants), Plan 05 (queries)

## Pages & Components

### `src/app/(main)/layout.tsx` — Main layout
- Navigation header with logo, links (Browse, Bundles — added later), search
- Footer with minimal links
- Server component

### `src/app/(main)/browse/page.tsx` — Browse page (server component)
- Reads `searchParams`: `type`, `tags` (comma-separated), `sort`, `q` (search), `page`
- Calls `getItems(filters)` with parsed params
- Renders `BrowseFilters` + `ItemGrid`
- Shows `EmptyState` when no results
- Includes pagination controls

### `src/app/(main)/browse/loading.tsx`
- Grid of `Skeleton` cards matching the item card layout

### `src/components/browse-filters.tsx` — `"use client"`
- Type toggle: 4 buttons for agent/skill/plugin/pack (multi-select or single)
- Tag filter: multi-select grouped by category (from TAG_CATEGORIES)
- Sort dropdown: trending/popular/newest
- Search input with debounced typing
- On change: updates URL search params via `useRouter().push()` (preserves other params)
- Clear all filters button

### `src/components/item-card.tsx` — Server component
- Props: `item: ItemWithAuthor`
- Shows: icon (32x32), name, short_description, type badge, vote count, tag badges (max 3), author avatar + username
- Entire card is a link to `/item/[slug]`
- Compact, scannable design

### `src/components/item-grid.tsx`
- Props: `items: ItemWithAuthor[]`
- Responsive CSS Grid: 1 col mobile, 2 cols tablet, 3 cols desktop
- Renders ItemCard for each item

### Pagination component (inline in browse page or small component)
- Previous/Next buttons
- Page indicator (Page X of Y)
- Uses URL search params for page state

## URL Structure
```
/browse                           → all items, trending sort
/browse?type=agent                → agents only
/browse?tags=python,testing       → filtered by tags
/browse?sort=newest               → sorted by newest
/browse?q=code+review             → text search
/browse?type=skill&tags=python&sort=popular&page=2  → combined
```

## Files Created
- `src/app/(main)/layout.tsx`
- `src/app/(main)/browse/page.tsx`
- `src/app/(main)/browse/loading.tsx`
- `src/components/item-card.tsx`
- `src/components/browse-filters.tsx`
- `src/components/item-grid.tsx`

## Verification
```bash
npm run type-check
npm run dev
# Visit /browse — should show seeded items
# Test each filter: type, tags, sort, search
# Test pagination
# Test combined filters
# Test empty results (search for nonsense)
# Verify URL params update and are bookmarkable
```
