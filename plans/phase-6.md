# Phase 6 — Cart & Install Script Generator

## Objective

Implement the cart system with localStorage persistence and generate Claude Code install scripts.

## Scope

- Add-to-cart / remove-from-cart on plugin cards and detail pages
- Cart page showing selected plugins
- Install script generator
- Copy-to-clipboard for generated script
- Cart badge in header showing count
- localStorage persistence

## Out of Scope

- User accounts or server-side cart
- Plugin version pinning
- Dependency resolution between plugins

## Dependencies

- Phase 4 completed (explorer with plugin cards)
- Phase 5 completed (detail page)

## Required Inputs

- `src/components/PluginCard.tsx` — needs cart button
- `src/app/plugin/[name]/page.tsx` — needs cart button
- `src/app/cart/page.tsx` — cart page shell

## Deliverables

- `src/lib/cart.ts` — cart state management (localStorage)
- `src/hooks/useCart.ts` — React hook for cart operations
- `src/components/CartButton.tsx` — add/remove toggle
- `src/components/CartBadge.tsx` — header cart count
- `src/components/ScriptGenerator.tsx` — install script output
- Updated cart page, plugin cards, detail page, header

## Completion Criteria

- [ ] Can add/remove plugins from cart
- [ ] Cart persists across page reloads (localStorage)
- [ ] Cart page lists all selected plugins
- [ ] Script generator produces correct format:
  ```
  /plugin marketplace add wshobson/agents
  /plugin install <name>@claude-code-workflows
  ```
- [ ] Copy-to-clipboard works
- [ ] Cart badge updates in header
- [ ] Empty cart state handled
- [ ] Can clear entire cart

## Risks

- localStorage may be disabled in some browsers
- Script format may need validation against actual Claude Code CLI

## Open Decisions

- Cart limit (if any)
- Whether to group script commands by category
- Whether to include comments in generated script

## Checklist

- [ ] Implement cart state management with localStorage
- [ ] Create useCart hook
- [ ] Add CartButton to PluginCard
- [ ] Add CartButton to plugin detail page
- [ ] Create CartBadge for header
- [ ] Build cart page with plugin list
- [ ] Implement ScriptGenerator
- [ ] Add copy-to-clipboard
- [ ] Add clear cart button
- [ ] Handle empty cart state
- [ ] Test persistence across reloads
- [ ] Test script output format

## Context Needed

- `claude.md`
- `src/types/catalog.ts`
- `src/components/PluginCard.tsx`
- `src/app/plugin/[name]/page.tsx`
- `src/app/cart/page.tsx`

## Allowed Files

- `src/lib/cart.ts` (new)
- `src/hooks/useCart.ts` (new)
- `src/components/CartButton.tsx` (new)
- `src/components/CartBadge.tsx` (new)
- `src/components/ScriptGenerator.tsx` (new)
- `src/app/cart/page.tsx`
- `src/components/PluginCard.tsx` (modify)
- `src/components/Header.tsx` (modify)
- `src/app/plugin/[name]/page.tsx` (modify)

## Protected Files

- `parser/*`
- `catalog.json`
- `src/app/page.tsx` (explorer logic)

## Execution Prompt

See `prompts/phase-6.txt`
