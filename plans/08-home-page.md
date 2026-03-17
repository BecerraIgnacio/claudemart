# Plan 08 — Home Page (MVP Complete)

## Goal
Build the `/` landing page. Hero with tagline + search, trending items, newest items, CTA to browse. This completes the MVP.

## Depends On
Plan 05 (queries), Plan 06 (item-card, browse page as search target)

## Components

### `src/app/(main)/page.tsx` — Replace placeholder
- Server component
- Fetches: `getTrendingItems(6)`, `getNewestItems(6)`
- Renders: HeroSection, trending carousel, newest carousel, CTA

### `src/components/hero-section.tsx`
- Large headline: "Discover Claude Code Extensions"
- Subtitle: "Community marketplace for agents, skills, plugins, and packs"
- Search bar: text input that navigates to `/browse?q=...` on submit
- `"use client"` (needs form submission handler)

### `src/components/item-carousel.tsx`
- Props: `title: string`, `items: ItemWithAuthor[]`, `viewAllHref: string`
- Section heading with "View all →" link
- Horizontal scrollable row of ItemCards
- Responsive: 1-4 visible cards depending on screen width
- No autoplay, just horizontal scroll with overflow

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

## Files Created
- `src/app/(main)/page.tsx` (replaces placeholder from Plan 00)
- `src/components/hero-section.tsx`
- `src/components/item-carousel.tsx`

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
