# Plan 05 — Supabase Client & Data Access Layer

## Goal
Initialize Supabase clients for browser and server. Create typed query functions that return data matching TypeScript types. This is the centralized data access layer — no component ever calls Supabase directly.

## Depends On
Plan 02 (types), Plan 04 (tables must exist)

## Install
```bash
npm install @supabase/ssr
```
(Note: `@supabase/supabase-js` already installed in Plan 04)

## Files

### `src/lib/supabase/client.ts` — Browser client
```ts
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
```

### `src/lib/supabase/server.ts` — Server client
```ts
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createServerSupabaseClient() {
  const cookieStore = await cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        },
      },
    }
  )
}
```

### `src/lib/supabase/types.ts` — Database type mapping
Manual type mapping from Supabase tables to our TypeScript types (or use `npx supabase gen types typescript` to generate).

### `src/lib/supabase/queries/items.ts`
Query functions for items:

- `getItems(filters)` — browse with optional type, tags, sort, search, pagination
  - Accepts: `{ type?, tags?, sort?, search?, page?, limit? }`
  - Sort: 'trending' (vote_count desc, recent bias), 'popular' (vote_count desc), 'newest' (created_at desc)
  - Search: uses Postgres full-text search (`to_tsvector/to_tsquery`)
  - Tags: `&&` array overlap operator
  - Returns: `{ items: ItemWithAuthor[], total: number }`

- `getItemBySlug(slug)` — single item with author info
  - Joins with users table
  - Returns: `ItemWithAuthor | null`

- `getItemsByAuthor(authorId)` — all items by a user
  - Returns: `Item[]`

- `getTrendingItems(limit)` — top items by recent vote activity
  - Returns: `ItemWithAuthor[]`

- `getNewestItems(limit)` — most recent items
  - Returns: `ItemWithAuthor[]`

### `src/lib/supabase/queries/users.ts`
- `getUserByUsername(username)` — returns `User | null`
- `getUserById(id)` — returns `User | null`

## Key Design Decisions
- All query functions are `async` and accept the Supabase client as first param (dependency injection for testability)
- All functions handle errors by throwing — let the caller (page/API route) decide how to handle
- Pagination uses offset/limit pattern with total count
- Search uses Postgres `to_tsvector('english', ...)` for full-text search

## Files Created
- `src/lib/supabase/client.ts`
- `src/lib/supabase/server.ts`
- `src/lib/supabase/types.ts`
- `src/lib/supabase/queries/items.ts`
- `src/lib/supabase/queries/users.ts`

## Verification
```bash
npm run type-check
npm run dev   # Verify no runtime errors on page load
```
