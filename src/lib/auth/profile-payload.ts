import type { User as AuthUser } from '@supabase/supabase-js'
import type { User } from '@/types'

export function buildProfileFromAuthUser(user: AuthUser): User {
  const meta = user.user_metadata
  const fallbackUsername = user.email?.split('@')[0] ?? user.id
  const username = meta.user_name ?? meta.preferred_username ?? fallbackUsername
  const parsedProviderId = Number(meta.provider_id ?? meta.sub)
  const githubId = Number.isFinite(parsedProviderId) ? parsedProviderId : Date.now()
  const avatarUrl = meta.avatar_url ?? `https://github.com/${username}.png`

  return {
    id: user.id,
    github_id: githubId,
    username,
    display_name: meta.full_name ?? meta.name ?? username,
    avatar_url: avatarUrl,
    bio: null,
    website_url: null,
    github_url: `https://github.com/${username}`,
    created_at: user.created_at ?? new Date().toISOString(),
  }
}
