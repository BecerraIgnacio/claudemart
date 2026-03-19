import type { User as AuthUser } from '@supabase/supabase-js'
import type { User } from '@/types'
import { createClient } from '@/lib/supabase/client'
import { buildProfileFromAuthUser } from '@/lib/auth/profile-payload'

type SyncResult = {
  profile: User
  error: string | null
}

export async function syncProfileFromAuthUser(authUser: AuthUser): Promise<SyncResult> {
  const profile = buildProfileFromAuthUser(authUser)
  const supabase = createClient()

  const { data, error } = await supabase
    .from('users')
    .upsert(profile, { onConflict: 'id' })
    .select('*')
    .single()

  if (!error && data) {
    return {
      profile: data as User,
      error: null,
    }
  }

  try {
    const response = await fetch('/api/auth/bootstrap-profile', { method: 'POST' })
    const payload = await response.json().catch(() => ({}))

    if (response.ok && payload) {
      return {
        profile: payload as User,
        error: null,
      }
    }

    return {
      profile,
      error: typeof payload?.error === 'string'
        ? payload.error
        : error?.message ?? 'Could not create your profile row.',
    }
  } catch (bootstrapError) {
    return {
      profile,
      error: bootstrapError instanceof Error
        ? bootstrapError.message
        : error?.message ?? 'Could not create your profile row.',
    }
  }
}
