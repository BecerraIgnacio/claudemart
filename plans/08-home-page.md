# Plan 08 — Home Page (MVP Complete)

## Goal
Build the `/` landing page. Hero with tagline + search, trending items, newest items, CTA to browse. This completes the MVP.

## Depends On
Plan 05 (queries), Plan 06 (item-card, browse page as search target)

## Components

### `src/app/(main)/page.tsx` — REFACTOR, do not replace
- **The existing `src/app/page.tsx` already has:** HeroBackground (animated canvas dots), sticky nav with backdrop blur, hero with search bar + type pills, featured FeaturedCards, trending ItemGrid, and footer.
- **Move** the file from `src/app/page.tsx` to `src/app/(main)/page.tsx` (since the `(main)` layout now owns the nav/footer — see Plan 06).
- **Remove** the nav and footer from this file (they now live in the `(main)` layout).
- **Remove** the hardcoded `items` array and replace with Supabase queries:
  - `const trending = await getTrendingItems(8)`
  - `const newest = await getNewestItems(8)`
  - `const featured = await getFeaturedItems(2)`
- **Keep everything else exactly as-is**: HeroBackground, hero section, search bar, type pills, FeaturedCard section, ItemGrid section, section headings.

### `src/components/hero-section.tsx` — DO NOT CREATE
- The hero already exists inline in `page.tsx` with the animated HeroBackground, search bar with glass effect (`bg-card/90 backdrop-blur-sm`), and type filter pills.
- Do not extract into a separate component unless needed for reuse (it isn't).

### `src/components/item-carousel.tsx` — OPTIONAL
- The existing home page uses `ItemGrid` (CSS grid) for trending items, not a horizontal carousel.
- If horizontal scroll is desired later, it can be added as an enhancement. For now, keep the grid layout.

## Layout
```
┌────────────────────────────────────┐
│          Hero Section              │
│  Discover Claude Code Extensions   │
│  Community marketplace for...      │
│  [Search extensions...    ] [Go]   │
├────────────────────────────────────┤
│  🔥 Trending                [All →]│
│  [Card] [Card] [Card] [Card] →     │
├────────────────────────────────────┤
│  ✨ Newest                  [All →]│
│  [Card] [Card] [Card] [Card] →     │
├────────────────────────────────────┤
│  Ready to publish?                 │
│  [Browse all →]                    │
└────────────────────────────────────┘
```

## Files Changed
- `src/app/page.tsx` → moved to `src/app/(main)/page.tsx` and refactored for real data
- No new component files needed

## Verification
```bash
npm run type-check
npm run lint
npm test
npm run dev
# Visit / — should show hero, trending items, newest items
# Search from hero → redirects to /browse?q=...
# "View all" links → /browse with appropriate filters
# Full e2e: / → search → browse → filter → click item → detail page
```

## MVP Milestone
After this plan, the app is **deployable and useful**:
- Users can discover extensions via search, browse, and filtering
- Users can view full details and copy install commands
- No auth required — fully read-only with seed data
