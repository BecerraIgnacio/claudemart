# Plan 03 — Zod Validators

## Goal
Create Zod schemas for all data validation: manifest, items, comments, bundles, profiles, API params. Each schema maps to a type from Plan 02.

## Depends On
Plan 02 (types and constants for enums)

## Install
```bash
npm install zod
```

## Schemas

### `src/lib/validators/manifest.ts`
Validates the `marketplace.json` file from GitHub repos:
```ts
import { z } from 'zod'
import { ALL_TAGS } from '@/lib/constants/tags'
import { ITEM_TYPES } from '@/lib/constants/item-types'

export const marketplaceJsonSchema = z.object({
  name: z.string().min(1).max(100),
  type: z.enum(['agent', 'skill', 'plugin', 'pack']),
  description: z.string().min(10).max(5000),
  short_description: z.string().min(10).max(200),
  icon: z.string().min(1),  // relative path to icon in repo
  tags: z.array(z.string()).min(1).max(10),
  install_command: z.string().min(1),
})
```

### `src/lib/validators/item.ts`
```ts
export const createItemSchema = z.object({
  name: z.string().min(1).max(100),
  slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/),
  type: z.enum(['agent', 'skill', 'plugin', 'pack']),
  description: z.string().min(10),
  short_description: z.string().min(10).max(200),
  repo_url: z.string().url(),
  icon_url: z.string().url(),
  install_command: z.string().min(1),
  tags: z.array(z.string()).min(1).max(10),
})
```

### `src/lib/validators/comment.ts`
```ts
export const createCommentSchema = z.object({
  item_id: z.string().uuid(),
  parent_id: z.string().uuid().nullable().optional(),
  body: z.string().min(1).max(5000).trim(),
})

export const updateCommentSchema = z.object({
  body: z.string().min(1).max(5000).trim(),
})
```

### `src/lib/validators/bundle.ts`
```ts
export const createBundleSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().min(10).max(1000),
})

export const addBundleItemSchema = z.object({
  item_id: z.string().uuid(),
})
```

### `src/lib/validators/user.ts`
```ts
export const updateProfileSchema = z.object({
  display_name: z.string().min(1).max(100).optional(),
  bio: z.string().max(500).nullable().optional(),
  website_url: z.string().url().nullable().optional(),
})
```

## Tests

### `src/lib/validators/__tests__/manifest.test.ts`
- Valid manifest passes
- Missing required fields fails
- Invalid type fails
- Description too short fails
- Tags array empty fails
- Tags array > 10 fails

### `src/lib/validators/__tests__/item.test.ts`
- Valid item passes
- Invalid slug (uppercase, spaces) fails
- Invalid repo_url fails
- Tags validation

## Files Created
- `src/lib/validators/manifest.ts`
- `src/lib/validators/item.ts`
- `src/lib/validators/comment.ts`
- `src/lib/validators/bundle.ts`
- `src/lib/validators/user.ts`
- `src/lib/validators/__tests__/manifest.test.ts`
- `src/lib/validators/__tests__/item.test.ts`

## Verification
```bash
npm test -- src/lib/validators
npm run type-check
```
