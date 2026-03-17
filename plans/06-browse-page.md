# Plan 06 — Browse Page

## Goal
Build `/browse` — the primary discovery surface. Server-side data fetching, item card grid, filters (type, tags), sorting, text search. URL search params for bookmarkable state.

## Depends On
Plan 01 (UI primitives), Plan 02 (constants), Plan 05 (queries)

## Pages & Components

### `src/app/(main)/layout.tsx` — Main layout
- **Extract** the nav and footer from the existing `src/app/page.tsx` into this layout. Preserve the exact styling:
  - Nav: `border-b border-border bg-background/80 backdrop-blur-sm sticky top-0` with logo (logo.svg + "Claude" in orange-500 + "mart"), nav links in `text-muted-foreground hover:text-foreground`, sign-in button in `bg-primary`.
  - Footer: `border-t border-border bg-background py-8` with simple text links.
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

### `src/components/item-card.tsx` — ALREADY EXISTS as `ItemCard.tsx`
- **Do NOT create.** Use the existing `src/components/ItemCard.tsx` which has the polished dark gradient card surface, spring hover animation (translateY + scale + type-colored glow), icon with drop-shadow, three-dot type indicator, and progressive disclosure "+Add" button.
- **Refactor only:** Update `ItemCardProps` to accept `ItemWithAuthor` type from `src/types/` instead of the current manual props. The visual output must remain identical.
- Import: `import { ItemCard } from "@/components/ItemCard"`

### `src/components/item-grid.tsx` — ALREADY EXISTS as `ItemGrid.tsx`
- **Do NOT create.** Use the existing `src/components/ItemGrid.tsx` which renders a responsive grid (2 cols md, 4 cols lg) with modal support via `ItemDetailModal`.
- **Refactor only:** Update to accept `ItemWithAuthor[]` instead of the current props shape.
- Import: `import { ItemGrid } from "@/components/ItemGrid"`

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
- `src/components/browse-filters.tsx`

## Files Refactored (DO NOT recreate)
- `src/components/ItemCard.tsx` — update props to accept `ItemWithAuthor`
- `src/components/ItemGrid.tsx` — update props to accept `ItemWithAuthor[]`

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
