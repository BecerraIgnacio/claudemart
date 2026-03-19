import type { SupabaseClient } from '@supabase/supabase-js'
import type { Subscription } from '@/types/subscription'

export async function getUserSubscription(
  client: SupabaseClient,
  userId: string,
): Promise<Subscription | null> {
  const { data, error } = await client
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw error
  }

  return data
}

export async function isUserPro(
  client: SupabaseClient,
  userId: string,
): Promise<boolean> {
  const sub = await getUserSubscription(client, userId)
  if (!sub) return false
  return sub.status === 'active' && new Date(sub.current_period_end) > new Date()
}
