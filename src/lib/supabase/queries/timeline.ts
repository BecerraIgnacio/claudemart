import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '../types'

type Client = SupabaseClient<Database>

export type TimelinePoint = {
  period: string
  item_count: number
  cumulative_count: number
}

export type MarketplaceStats = {
  totalItems: number
  totalInstalls: number
  totalUsers: number
}

export async function getTimelineData(
  client: Client,
  granularity: 'day' | 'week' | 'month' = 'week',
  limit = 12
): Promise<TimelinePoint[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (client as any).rpc('get_items_timeline', {
    p_granularity: granularity,
    p_limit: limit,
  })

  if (error) throw error

  return (data as unknown as TimelinePoint[]) ?? []
}

export async function getMarketplaceStats(client: Client): Promise<MarketplaceStats> {
  const [itemsRes, installsRes, usersRes] = await Promise.all([
    client.from('items').select('*', { count: 'exact', head: true }),
    client.from('installs').select('*', { count: 'exact', head: true }),
    client.from('users').select('*', { count: 'exact', head: true }),
  ])

  return {
    totalItems: itemsRes.count ?? 0,
    totalInstalls: installsRes.count ?? 0,
    totalUsers: usersRes.count ?? 0,
  }
}
