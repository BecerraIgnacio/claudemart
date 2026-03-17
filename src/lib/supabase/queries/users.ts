import type { SupabaseClient } from '@supabase/supabase-js'
import type { User } from '@/types'
import type { Database } from '../types'

type Client = SupabaseClient<Database>

export async function getUserByUsername(
  client: Client,
  username: string
): Promise<User | null> {
  const { data, error } = await client
    .from('users')
    .select('*')
    .eq('username', username)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw error
  }

  return data as User
}

export async function getUserById(
  client: Client,
  id: string
): Promise<User | null> {
  const { data, error } = await client
    .from('users')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw error
  }

  return data as User
}
