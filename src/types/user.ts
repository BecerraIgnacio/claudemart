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
