# Phase 4 — Explorer & Search

## Objective

Build the main explorer page with plugin grid, category filters, and text search.

## Scope

- Plugin card component
- Grid/list layout for plugin browsing
- Category filter sidebar or tabs
- Text search (plugin name, description)
- Plugin count badges per category
- Responsive layout

## Out of Scope

- Plugin detail page content (Phase 5)
- Cart add/remove buttons (Phase 6)
- Advanced search (tags, author filter)

## Dependencies

- Phase 3 completed (app shell, types, catalog loading)

## Required Inputs

- `src/types/catalog.ts` — TypeScript types
- `src/lib/catalog.ts` — data loader
- `catalog.json` — data source

## Deliverables

- `src/components/PluginCard.tsx`
- `src/components/PluginGrid.tsx`
- `src/components/CategoryFilter.tsx`
- `src/components/SearchBar.tsx`
- Updated `src/app/page.tsx` — fully functional explorer

## Completion Criteria

- [x] All 72 plugins render in the grid
- [x] Category filter narrows results correctly
- [x] Text search filters by name and description
- [x] Plugin cards show: name, description, category, version
- [x] Clicking a card navigates to `/plugin/[name]`
- [x] Responsive on mobile and desktop
- [x] No performance issues with full catalog

## Risks

- Search performance with client-side filtering
- Category list may be long (23+ categories)

## Open Decisions

- Search library: Fuse.js, simple includes, or build-time index
- Filter UX: sidebar, top tabs, or dropdown
- Grid vs list toggle

## Checklist

- [x] Create PluginCard component
- [x] Create PluginGrid with responsive layout
- [x] Implement CategoryFilter
- [x] Implement SearchBar
- [x] Wire search + filter to plugin list
- [x] Add category count badges
- [x] Link cards to detail pages
- [x] Test with full catalog
- [x] Test responsive behavior
- [x] Test empty/no-results state

## Context Needed

- `claude.md`
- `src/types/catalog.ts`
- `src/app/page.tsx`
- `src/lib/catalog.ts`

## Allowed Files

- `src/components/*`
- `src/app/page.tsx`
- `src/lib/*` (new utilities only)

## Protected Files

- `parser/*`
- `catalog.json`
- `src/app/plugin/*`
- `src/app/cart/*`

## Execution Prompt

See `prompts/phase-4.txt`
