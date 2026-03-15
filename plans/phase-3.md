# Phase 3 — Frontend Foundation

## Objective

Set up the Next.js app shell with layout, routing, data loading, and shared components.

## Scope

- App layout with header, navigation, footer
- Route structure: `/`, `/plugin/[name]`, `/cart`
- Load catalog.json at build time
- Create shared types (matching data model)
- Basic page shells (no full implementation)
- Tailwind base styles and theme tokens

## Out of Scope

- Plugin grid/list (Phase 4)
- Search and filters (Phase 4)
- Plugin detail content (Phase 5)
- Cart functionality (Phase 6)

## Dependencies

- Phase 2 completed (catalog.json exists)

## Required Inputs

- `reference/data-model.md` — for TypeScript types
- `catalog.json` — generated in Phase 2
- `docs/architecture.md` — page structure

## Deliverables

- `src/types/catalog.ts` — TypeScript interfaces
- `src/lib/catalog.ts` — catalog data loading utility
- `src/app/layout.tsx` — root layout with header/footer
- `src/app/page.tsx` — home page shell
- `src/app/plugin/[name]/page.tsx` — detail page shell
- `src/app/cart/page.tsx` — cart page shell
- `src/components/Header.tsx`, `Footer.tsx`
- Tailwind theme configuration

## Completion Criteria

- [x] All three routes render without errors
- [x] catalog.json loads correctly at build time
- [x] TypeScript types match catalog.json structure
- [x] Layout renders header and footer on all pages
- [x] `npm run build` succeeds with no type errors
- [x] Navigation between pages works

## Risks

- catalog.json shape may differ from expected types
- Next.js App Router data loading patterns may need adjustment

## Open Decisions

- Color scheme and design direction
- Header navigation items
- Whether to use a component library (shadcn/ui) or pure Tailwind

## Checklist

- [x] Create TypeScript interfaces from data model
- [x] Create catalog data loading utility
- [x] Build root layout with header + footer
- [x] Create home page shell
- [x] Create plugin detail page shell with dynamic route
- [x] Create cart page shell
- [x] Configure Tailwind theme (colors, spacing)
- [x] Verify all routes
- [x] Verify build succeeds

## Context Needed

- `claude.md`
- `reference/data-model.md`
- `docs/architecture.md`

## Allowed Files

- `src/**/*`
- `tailwind.config.*`

## Protected Files

- `parser/*`
- `catalog.json`
- `docs/*`
- `plans/*`
- `reference/*`

## Execution Prompt

See `prompts/phase-3.txt`
