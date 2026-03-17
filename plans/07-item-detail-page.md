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
- Large icon (64x64), name, type badge
- Author: avatar + username (link to `/profile/[username]`)
- Stats row: vote count, install count
- GitHub repo link (external)

### `src/components/install-command.tsx`
- Props: `command: string`
- Displays the install command in a styled code block
- Uses `CopyButton` to copy to clipboard
- Monospace font, dark background

### `src/components/markdown-renderer.tsx`
- Props: `content: string`
- Uses `react-markdown` with `remark-gfm` plugin
- Custom styling via Tailwind prose classes (`prose prose-slate`)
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
