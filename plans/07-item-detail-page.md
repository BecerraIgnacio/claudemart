# Plan 07 — Item Detail Page

## Goal
Build `/item/[slug]` — full item view with description, metadata, install command (copy-to-clipboard), and author info.

## Depends On
Plan 01 (UI primitives), Plan 05 (queries)

## Install
```bash
npm install react-markdown remark-gfm
```
(For rendering markdown descriptions safely)

## Pages & Components

### `src/app/(main)/item/[slug]/page.tsx` — Server component
- Fetches item by slug via `getItemBySlug(slug)`
- If not found, call `notFound()`
- Renders: ItemDetailHeader, markdown description, install command, tags, repo link
- `generateMetadata` for SEO (title, description, og:image)

### `src/app/(main)/item/[slug]/loading.tsx`
- Skeleton layout matching the detail page structure

### `src/app/(main)/item/[slug]/not-found.tsx`
- "Item not found" message with link back to browse

### `src/components/item-detail-header.tsx`
- Props: `item: ItemWithAuthor`
- **Reuse the visual language** from the existing `src/components/ItemDetailModal.tsx`:
  - Background: `linear-gradient(180deg, #131316, #0a0a0c)`
  - Border: `1px solid rgba(255,255,255,0.08)`
  - Box-shadow with type-colored ring: `0 0 0 1px {colorRing}, 0 40px 80px rgba(0,0,0,0.9), 0 0 60px {colorRing}`
  - Icon container: `h-16 w-16 rounded-2xl bg-muted flex items-center justify-center` with `filter: drop-shadow(0 0 8px {glow})`
  - Type badge: `rounded-full px-2.5 py-0.5 text-xs font-medium` with `TYPE_COLORS[type].bg`
  - Stats: icons + numbers in `text-sm text-muted-foreground`
- **Keep `ItemDetailModal.tsx`** — it continues to serve as the quick-preview modal on the browse page.
- Import design tokens from `src/lib/constants/design-tokens.ts`
- Author: avatar + username (link to `/profile/[username]`)
- GitHub repo link (external)

### `src/components/install-command.tsx`
- Props: `command: string`
- **Extract** the install command section from `ItemDetailModal.tsx` into its own component.
- Keep the existing styling: `background: rgba(255,255,255,0.03)`, `border: 1px solid rgba(255,255,255,0.06)`, `rounded-xl px-4 py-3`, monospace text.
- Uses `CopyButton` to copy to clipboard

### `src/components/markdown-renderer.tsx`
- Props: `content: string`
- Uses `react-markdown` with `remark-gfm` plugin
- Use `prose-invert` for dark theme compatibility (NOT `prose-slate` which is for light themes).
- Body text: `text-muted-foreground`, headings: `text-card-foreground`, links: `text-foreground hover:text-orange-400`.
- Code blocks: use the same code-block surface as install-command (`rgba(255,255,255,0.03)` bg).
- Sanitizes HTML (react-markdown does this by default)
- Handles code blocks, tables, lists, headings, links

## Layout
```
┌──────────────────────────────────┐
│ [Icon]  Item Name     [Type]     │
│         by @username             │
│         ▲ 42 votes · 128 installs│
├──────────────────────────────────┤
│ Install Command                  │
│ ┌────────────────────────┐       │
│ │ claude install foo/bar │ [Copy] │
│ └────────────────────────┘       │
├──────────────────────────────────┤
│ Description (Markdown)           │
│ ...                              │
├──────────────────────────────────┤
│ Tags: [python] [testing] [api]   │
├──────────────────────────────────┤
│ View on GitHub →                 │
└──────────────────────────────────┘
```

## Files Created
- `src/app/(main)/item/[slug]/page.tsx`
- `src/app/(main)/item/[slug]/loading.tsx`
- `src/app/(main)/item/[slug]/not-found.tsx`
- `src/components/item-detail-header.tsx`
- `src/components/install-command.tsx`
- `src/components/markdown-renderer.tsx`

## Verification
```bash
npm run type-check
npm run dev
# Visit /item/[any-seeded-slug] — should render full detail
# Test markdown rendering (headings, code, lists)
# Test copy install command
# Test 404 for non-existent slug
# Test author link points to /profile/[username]
```
