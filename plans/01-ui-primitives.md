# Plan 01 — UI Primitives (Design System)

## Goal
Build stateless, presentational UI components that every page will reuse. Pure Tailwind styling, no business logic. Each component gets a unit test.

> **Note:** The project already uses shadcn (base-nova style) with OKLCH dark theme variables in `globals.css`. Prefer `npx shadcn@latest add <component>` for Card, Input, Badge, Avatar, Textarea, Select, Skeleton — they will auto-inherit the theme. Only create custom components for CopyButton and EmptyState.

## Depends On
Plan 00 (scaffolding, Vitest, Tailwind)

## Components

### 1. Button (`src/components/ui/button.tsx`) — ALREADY EXISTS
- **Skip** — a shadcn base-nova Button with CVA variants already exists and inherits the dark theme from `globals.css`.
- Do NOT create a new button. All plans should import from `@/components/ui/button`.

### 2. Card (`src/components/ui/card.tsx`)
- Props: `children`, `className` (for overrides)
- Subcomponents: `CardHeader`, `CardContent`, `CardFooter` (slot-based composition)
- Render: rounded border container with padding

### 3. Input (`src/components/ui/input.tsx`)
- Props: `label`, `error` (string), `id`, native input props
- Render: label above input, red border + error message when `error` is set

### 4. Badge (`src/components/ui/badge.tsx`)
- Props: `variant` (default | type | tag), `children`
- Use for item types (agent/skill/plugin/pack) and tags
- Different colors per variant

### 5. Avatar (`src/components/ui/avatar.tsx`)
- Props: `src` (image URL), `alt`, `fallback` (initials string), `size` (sm | md | lg)
- Render: circular image, shows fallback initials if image fails to load
- `"use client"` (needs onError state)

### 6. Textarea (`src/components/ui/textarea.tsx`)
- Props: `label`, `error`, native textarea props
- Same pattern as Input

### 7. Select (`src/components/ui/select.tsx`)
- Props: `label`, `options` (array of {value, label}), `error`, native select props
- Render: native `<select>` with custom styling

### 8. CopyButton (`src/components/ui/copy-button.tsx`)
- Props: `text` (string to copy), `children` (optional label)
- `"use client"` — uses `navigator.clipboard.writeText`
- Shows "Copied!" feedback for 2 seconds after click

### 9. Skeleton (`src/components/ui/skeleton.tsx`)
- Props: `className` (for width/height), `variant` (text | circular | rectangular)
- Render: animated pulse placeholder

### 10. EmptyState (`src/components/ui/empty-state.tsx`)
- Props: `title`, `description`, `action` (optional ReactNode for a CTA button)
- Render: centered container with icon, title, description, optional action

## Files Created
- `src/components/ui/button.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/input.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/avatar.tsx`
- `src/components/ui/textarea.tsx`
- `src/components/ui/select.tsx`
- `src/components/ui/copy-button.tsx`
- `src/components/ui/skeleton.tsx`
- `src/components/ui/empty-state.tsx`
- `src/components/ui/__tests__/button.test.tsx`
- `src/components/ui/__tests__/card.test.tsx`
- `src/components/ui/__tests__/input.test.tsx`
- `src/components/ui/__tests__/badge.test.tsx`
- `src/components/ui/__tests__/avatar.test.tsx`
- `src/components/ui/__tests__/copy-button.test.tsx`
- `src/components/ui/__tests__/skeleton.test.tsx`
- `src/components/ui/__tests__/empty-state.test.tsx`

## Verification
```bash
npm test -- src/components/ui
npm run type-check
```
