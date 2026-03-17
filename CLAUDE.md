# Claude Code Marketplace

## Project Overview
Community marketplace for Claude Code agents, skills, plugins, and packs. Next.js (App Router) + Supabase + Tailwind CSS. Hosted on Vercel.

## Code Style
- TypeScript for all code, strict mode
- ES modules (import/export), never CommonJS
- 2-space indentation
- Destructure imports when possible
- Named exports preferred over default exports
- Use `type` imports for type-only imports (`import type { ... }`)
- Prefer server components; use `"use client"` only when needed

## Project Structure
```
src/
  app/              # Next.js App Router pages and layouts
    api/            # API route handlers
    (auth)/         # Auth-related pages (login callback)
    (main)/         # Public pages (browse, item detail, bundles)
    (dashboard)/    # Authenticated pages (publish, dashboard, bundle/create)
  components/       # Reusable React components
    ui/             # Primitive UI components (Button, Card, Input, etc.)
  lib/              # Shared utilities
    supabase/       # Supabase client and helpers
    github/         # GitHub API (Octokit) helpers
    validators/     # Zod schemas for manifest validation, etc.
    constants/      # Predefined tags, types, config
  types/            # Shared TypeScript types
supabase/
  migrations/       # SQL migration files
```

## Build & Dev Commands
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run type-check` — TypeScript compiler check
- `npx supabase migration new <name>` — create migration
- `npx supabase db push` — apply migrations locally

## Testing
- Vitest for unit tests
- Tests live in `__tests__/` folders alongside source
- Run all: `npm test`
- Run one: `npm test -- path/to/test`

## Key Conventions
- Supabase client: `src/lib/supabase/client.ts` (browser) and `src/lib/supabase/server.ts` (server)
- All DB queries go through server components or API routes, never from client directly
- Zod for all validation (manifest, form inputs, API params)
- Use Supabase Row Level Security (RLS) — never trust the client
- Error responses follow `{ error: string }` shape
- GitHub API calls use Octokit, initialized in `src/lib/github/client.ts`

## Before Committing
- `npm run type-check` passes
- `npm run lint` passes
- `npm test` passes
- No secrets in committed files

## What NOT to Do
- Don't add comments to obvious code
- Don't create utility abstractions for one-time use
- Don't add error handling for impossible cases
- Don't mock Supabase in tests — use the test database
- Don't install packages without checking if an existing dep already covers it

## Reference
- Full product spec: `idea.md`
- Build plans: `plans/` directory (numbered, atomic steps)
