# Plan 20 — Home Page: Featured Bundles

## Goal
Add a featured bundles section to the home page. Final polish step that ties bundles into the main experience.

## Depends On
Plan 08 (home page), Plan 18 (bundle cards)

## Changes

### Modify `src/app/(main)/page.tsx`
- Add a new section between newest items and the CTA
- Fetch latest/featured bundles (top 4 by item count or newest)
- Render BundleCarousel

### Create `src/components/bundle-carousel.tsx`
- Props: `title: string`, `bundles: BundleWithMeta[]`, `viewAllHref: string`
- Same pattern as `item-carousel.tsx`
- Section heading with "View all →" link to `/bundles`
- Horizontal scrollable row of BundleCards

### Modify `src/app/(main)/layout.tsx`
- Ensure "Bundles" link is in nav (may already be done in Plan 18)

## Updated Home Layout
```
┌────────────────────────────────────┐
│          Hero Section              │
├────────────────────────────────────┤
│  🔥 Trending                [All →]│
│  [Card] [Card] [Card] [Card] →     │
├────────────────────────────────────┤
│  ✨ Newest                  [All →]│
│  [Card] [Card] [Card] [Card] →     │
├────────────────────────────────────┤
│  📦 Featured Bundles     [All →]   │
│  [Bundle] [Bundle] [Bundle] →      │
├────────────────────────────────────┤
│  Ready to publish? [Browse all →]  │
└────────────────────────────────────┘
```

## Files Created
- `src/components/bundle-carousel.tsx`

## Files Modified
- `src/app/(main)/page.tsx` (add bundles section)

## Verification
```bash
npm run type-check
npm run dev
# Visit / → bundles section appears (if bundles exist)
# "View all" → navigates to /bundles
# If no bundles exist → section hidden gracefully
```
