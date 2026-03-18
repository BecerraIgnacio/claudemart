import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '../types'

type Client = SupabaseClient<Database>

export async function recordInstall(
  client: Client,
  itemId: string,
  ipHash: string
): Promise<void> {
  const { error } = await client
    .from('installs')
    .insert({ item_id: itemId, ip_hash: ipHash })

  if (error) throw error
}

export async function hasRecentInstall(
  client: Client,
  itemId: string,
  ipHash: string
): Promise<boolean> {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()

  const { data, error } = await client
    .from('installs')
    .select('id')
    .eq('item_id', itemId)
    .eq('ip_hash', ipHash)
    .gte('created_at', oneHourAgo)
    .limit(1)

  if (error) throw error
  return (data ?? []).length > 0
}

export async function getInstallCountByItem(
  client: Client,
  itemId: string
): Promise<number> {
  const { data, error } = await client
    .from('items')
    .select('install_count')
    .eq('id', itemId)
    .single()

  if (error) throw error
  return (data as { install_count: number }).install_count
}
