# Plan 19 — Bundles: Create

## Goal
Build `/bundle/create` — form to create a bundle by searching and adding items. Auth required.

## Depends On
Plan 09 (auth), Plan 13 (dashboard layout), Plan 17 (bundles API)

## Files

### `src/app/(dashboard)/bundle/create/page.tsx`
- Server component wrapper
- Renders BundleCreateForm

### `src/components/bundle-create-form.tsx` — `"use client"`
- Fields:
  - Name (Input)
  - Description (Textarea)
  - Items: uses ItemSearchPicker to search and add items
- Shows list of selected items with remove button for each
- "Create Bundle" button
- On submit: POST to `/api/bundles` → then POST to `/api/bundles/[id]/items` for each item
- Success: redirect to `/bundle/[slug]`
- Validates with `createBundleSchema` on client side

### `src/components/item-search-picker.tsx` — `"use client"`
- Props: `selectedItemIds: string[]`, `onAdd: (item) => void`
- Search input with debounced typing
- Dropdown results showing matching items (uses existing search query)
- Click item to add to selection
- Already-selected items shown as disabled in results
- Calls GET `/api/items/search?q=...` or reuses existing browse API

### API for item search (if needed)
- Could add a lightweight `src/app/api/items/search/route.ts`
- GET `?q=search_term&limit=10`
- Returns `ItemWithAuthor[]` matching the query
- Or reuse the browse page's data fetching logic

## Layout
```
┌──────────────────────────────────┐
│  Create Bundle                   │
├──────────────────────────────────┤
│  Name: [________________]        │
│                                  │
│  Description:                    │
│  [________________________]      │
│  [________________________]      │
│                                  │
│  Add Items:                      │
│  [Search items...        ]       │
│  ┌─ Results ──────────────┐      │
│  │ Python Agent       [+] │      │
│  │ Test Runner Skill  [+] │      │
│  └────────────────────────┘      │
│                                  │
│  Selected Items (3):             │
│  • Python Agent          [×]     │
│  • Code Reviewer         [×]     │
│  • Deploy Plugin         [×]     │
│                                  │
│  [Create Bundle]                 │
└──────────────────────────────────┘
```

## Files Created
- `src/app/(dashboard)/bundle/create/page.tsx`
- `src/components/bundle-create-form.tsx`
- `src/components/item-search-picker.tsx`

## Verification
```bash
npm run type-check
npm run dev
# Sign in → /bundle/create
# Enter name, description
# Search for items → results appear
# Add items → appear in selected list
# Remove item → removed from list
# Create → bundle created → redirect to bundle detail
# Sign out → /bundle/create redirects to login
```
