import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '../types'

type Client = SupabaseClient<Database>

export type DashboardItem = {
  id: string
  name: string
  slug: string
  type: string
  vote_count: number
  install_count: number
  created_at: string
}

export type DashboardData = {
  items: DashboardItem[]
  totalItems: number
  totalInstalls: number
  totalVotes: number
}

export async function getDashboardData(
  client: Client,
  userId: string
): Promise<DashboardData> {
  const { data: items, error } = await client
    .from('items')
    .select('id, name, slug, type, vote_count, install_count, created_at')
    .eq('author_id', userId)
    .order('install_count', { ascending: false })

  if (error) throw error

  const rows = items ?? []

  return {
    items: rows,
    totalItems: rows.length,
    totalInstalls: rows.reduce((sum, item) => sum + item.install_count, 0),
    totalVotes: rows.reduce((sum, item) => sum + item.vote_count, 0),
  }
}
