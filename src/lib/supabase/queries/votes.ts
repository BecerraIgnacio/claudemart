import type { SupabaseClient } from '@supabase/supabase-js'
import type { Vote } from '@/types/vote'
import type { Database } from '../types'

type Client = SupabaseClient<Database>

export async function getUserVote(
  client: Client,
  userId: string,
  itemId: string
): Promise<Vote | null> {
  const { data, error } = await client
    .from('votes')
    .select('*')
    .eq('user_id', userId)
    .eq('item_id', itemId)
    .maybeSingle()

  if (error) throw error
  return data as Vote | null
}

export async function getUserVotesForItems(
  client: Client,
  userId: string,
  itemIds: string[]
): Promise<Map<string, 1 | -1>> {
  if (itemIds.length === 0) return new Map()

  const { data, error } = await client
    .from('votes')
    .select('*')
    .eq('user_id', userId)
    .in('item_id', itemIds)

  if (error) throw error

  const map = new Map<string, 1 | -1>()
  for (const row of (data ?? []) as Vote[]) {
    map.set(row.item_id, row.value)
  }
  return map
}

export async function castVote(
  client: Client,
  userId: string,
  itemId: string,
  value: 1 | -1
): Promise<void> {
  // Delete then insert (RLS has no UPDATE policy, only DELETE+INSERT)
  await removeVote(client, userId, itemId)

  const { error } = await (client
    .from('votes') as unknown as { insert: (row: Record<string, unknown>) => { error: Error | null } })
    .insert({ user_id: userId, item_id: itemId, value })

  if (error) throw error
}

export async function removeVote(
  client: Client,
  userId: string,
  itemId: string
): Promise<void> {
  const { error } = await client
    .from('votes')
    .delete()
    .eq('user_id', userId)
    .eq('item_id', itemId)

  if (error) throw error
}

export async function getItemVoteCount(
  client: Client,
  itemId: string
): Promise<number> {
  const { data, error } = await client
    .from('items')
    .select('vote_count')
    .eq('id', itemId)
    .single()

  if (error) throw error
  return (data as { vote_count: number }).vote_count
}
