# Plan 16 — Creator Dashboard

## Goal
Build `/dashboard` — private page showing the logged-in user's published items with analytics (install counts, vote counts).

## Depends On
Plan 09 (auth), Plan 13 (dashboard layout)

## Files

### `src/app/(dashboard)/dashboard/page.tsx` — Server component
- Fetches dashboard data for current user via `getDashboardData()`
- If no items published, show empty state with CTA to publish
- Renders: DashboardStats (summary) + DashboardItemsTable (per-item breakdown)

### `src/components/dashboard-stats.tsx`
- Props: `stats: { totalItems, totalInstalls, totalVotes }`
- 3 summary cards in a row:
  - Published Items (count)
  - Total Installs (count)
  - Total Votes (count)
- Simple, clean card layout using Card component

### `src/components/dashboard-items-table.tsx`
- Props: `items: DashboardItem[]` (item with per-item stats)
- Table with columns: Name, Type, Installs, Votes, Published Date
- Item name links to item detail page
- Sorted by most installs by default
- Responsive: on mobile, collapses to card layout

### `src/lib/supabase/queries/dashboard.ts`
```ts
type DashboardItem = {
  id: string
  name: string
  slug: string
  type: ItemType
  vote_count: number
  install_count: number
  created_at: string
}

type DashboardData = {
  items: DashboardItem[]
  totalItems: number
  totalInstalls: number
  totalVotes: number
}

export async function getDashboardData(supabase, userId): Promise<DashboardData>
```
- Fetches all items by the user
- Aggregates total installs and votes
- Returns structured dashboard data

## Layout
```
┌─────────────────────────────────────┐
│  Dashboard                          │
├────────┬────────┬───────────────────┤
│ Items  │Installs│ Votes             │
│   5    │  342   │  127              │
├────────┴────────┴───────────────────┤
│  Your Extensions                    │
│ ┌──────────┬──────┬────┬────┬─────┐ │
│ │ Name     │ Type │ ↓  │ ▲  │ Date│ │
│ ├──────────┼──────┼────┼────┼─────┤ │
│ │ My Agent │Agent │ 150│ 42 │ 3/1 │ │
│ │ My Skill │Skill │ 100│ 35 │ 2/15│ │
│ └──────────┴──────┴────┴────┴─────┘ │
└─────────────────────────────────────┘
```

## Files Created
- `src/app/(dashboard)/dashboard/page.tsx`
- `src/components/dashboard-stats.tsx`
- `src/components/dashboard-items-table.tsx`
- `src/lib/supabase/queries/dashboard.ts`

## Verification
```bash
npm run type-check
npm run dev
# Sign in → /dashboard → shows stats and items table
# If no items → shows empty state with "Publish" CTA
# Click item name → goes to item detail
# Sign out → /dashboard redirects to login
```
