export type ItemType = 'agent' | 'skill' | 'plugin' | 'pack'

export type Item = {
  id: string
  slug: string
  name: string
  type: ItemType
  description: string
  short_description: string
  repo_url: string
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
