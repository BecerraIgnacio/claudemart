# Plan 02 — Types & Constants

## Goal
Define all shared TypeScript types and predefined constants. No runtime dependencies, no database calls. These are the contracts that all modules code against.

## Depends On
Plan 00

## Types

### `src/types/item.ts`
```ts
export type ItemType = 'agent' | 'skill' | 'plugin' | 'pack'

export type Item = {
  id: string
  slug: string
  name: string
  type: ItemType
  description: string
  short_description: string
  repo_url: string
  icon_url: string
  install_command: string
  author_id: string
  tags: string[]
  created_at: string
  updated_at: string
  vote_count: number
  install_count: number
}

export type ItemWithAuthor = Item & {
  author: {
    username: string
    display_name: string
    avatar_url: string
  }
}
```

### `src/types/user.ts`
```ts
export type User = {
  id: string
  github_id: number
  username: string
  display_name: string
  avatar_url: string
  bio: string | null
  website_url: string | null
  github_url: string
  created_at: string
}

export type Profile = Pick<User, 'username' | 'display_name' | 'avatar_url' | 'bio' | 'website_url' | 'github_url'>
```

### `src/types/vote.ts`
```ts
export type Vote = {
  id: string
  user_id: string
  item_id: string
  value: 1 | -1
  created_at: string
}
```

### `src/types/comment.ts`
```ts
export type Comment = {
  id: string
  item_id: string
  user_id: string
  parent_id: string | null
  body: string
  created_at: string
  updated_at: string
}

export type CommentWithAuthor = Comment & {
  author: {
    username: string
    display_name: string
    avatar_url: string
  }
}
```

### `src/types/bundle.ts`
```ts
export type Bundle = {
  id: string
  slug: string
  name: string
  description: string
  author_id: string
  created_at: string
  updated_at: string
}

export type BundleWithItems = Bundle & {
  items: Item[]
  author: {
    username: string
    display_name: string
    avatar_url: string
  }
}
```

### `src/types/install.ts`
```ts
export type Install = {
  id: string
  item_id: string
  created_at: string
}
```

### `src/types/index.ts`
Re-export all types from one barrel file.

## Constants

### `src/lib/constants/tags.ts`
```ts
export const TAG_CATEGORIES = {
  language: ['python', 'javascript', 'typescript', 'go', 'rust', 'java'],
  domain: ['frontend', 'backend', 'fullstack', 'devops', 'database', 'api'],
  activity: ['testing', 'deployment', 'debugging', 'documentation', 'security', 'performance'],
  framework: ['react', 'nextjs', 'django', 'fastapi', 'express', 'vue'],
  workflow: ['code-review', 'git', 'ci-cd', 'refactoring', 'seo'],
} as const

export type TagCategory = keyof typeof TAG_CATEGORIES
export type Tag = typeof TAG_CATEGORIES[TagCategory][number]

export const ALL_TAGS = Object.values(TAG_CATEGORIES).flat()
```

### `src/lib/constants/item-types.ts`
```ts
export const ITEM_TYPES = [
  { value: 'agent', label: 'Agent', description: 'Autonomous AI agent' },
  { value: 'skill', label: 'Skill', description: 'Reusable skill/command' },
  { value: 'plugin', label: 'Plugin', description: 'Tool integration plugin' },
  { value: 'pack', label: 'Pack', description: 'Configuration pack' },
] as const
```

### `src/lib/constants/sorting.ts`
```ts
export const SORT_OPTIONS = [
  { value: 'trending', label: 'Trending', description: 'Most votes recently' },
  { value: 'popular', label: 'Most Popular', description: 'Most votes all time' },
  { value: 'newest', label: 'Newest', description: 'Recently published' },
] as const

export type SortOption = typeof SORT_OPTIONS[number]['value']
```

## Files Created
- `src/types/item.ts`
- `src/types/user.ts`
- `src/types/vote.ts`
- `src/types/comment.ts`
- `src/types/bundle.ts`
- `src/types/install.ts`
- `src/types/index.ts`
- `src/lib/constants/tags.ts`
- `src/lib/constants/item-types.ts`
- `src/lib/constants/sorting.ts`

## Verification
```bash
npm run type-check   # All types compile
```
