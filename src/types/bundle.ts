import type { ItemWithAuthor } from './item'

export type Bundle = {
  id: string
  slug: string
  name: string
  description: string
  tags: string[]
  author_id: string
  created_at: string
  updated_at: string
}

export type BundleWithItems = Bundle & {
  items: ItemWithAuthor[]
  author: {
    username: string
    display_name: string
    avatar_url: string
  }
}
