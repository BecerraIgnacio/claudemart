import type { Json } from '@/lib/supabase/types'
import { createServiceSupabaseClient } from '@/lib/supabase/service'

export type UsageAction = 'compare' | 'publish_analyze'

export function getUtcDayStart(date = new Date()) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
}

export function getUtcMonthStart(date = new Date()) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1))
}

export function minutesAgo(minutes: number, date = new Date()) {
  return new Date(date.getTime() - minutes * 60_000)
}

export function hoursAgo(hours: number, date = new Date()) {
  return new Date(date.getTime() - hours * 60 * 60_000)
}

export async function countUsageEvents({
  userId,
  action,
  since,
}: {
  userId: string
  action: UsageAction
  since: Date
}) {
  const service = createServiceSupabaseClient()
  const { count, error } = await service
    .from('usage_events')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('action', action)
    .gte('created_at', since.toISOString())

  if (error) {
    throw error
  }

  return count ?? 0
}

export async function logUsageEvent({
  userId,
  action,
  metadata = {},
}: {
  userId: string
  action: UsageAction
  metadata?: Json
}) {
  const service = createServiceSupabaseClient()
  const { error } = await service
    .from('usage_events')
    .insert({ user_id: userId, action, metadata })

  if (error) {
    throw error
  }
}

export async function getLatestUsageEvent({
  userId,
  action,
}: {
  userId: string
  action: UsageAction
}) {
  const service = createServiceSupabaseClient()
  const { data, error } = await service
    .from('usage_events')
    .select('created_at, metadata')
    .eq('user_id', userId)
    .eq('action', action)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (error) {
    throw error
  }

  return data
}

export async function hasRecentUsageEvent({
  userId,
  action,
  since,
  metadataContains,
}: {
  userId: string
  action: UsageAction
  since: Date
  metadataContains?: Record<string, Json>
}) {
  const service = createServiceSupabaseClient()
  let query = service
    .from('usage_events')
    .select('id')
    .eq('user_id', userId)
    .eq('action', action)
    .gte('created_at', since.toISOString())
    .limit(1)

  if (metadataContains) {
    query = query.contains('metadata', metadataContains)
  }

  const { data, error } = await query.maybeSingle()
  if (error) {
    throw error
  }

  return Boolean(data)
}
