import type { SupabaseClient } from '@supabase/supabase-js'
import type { ItemType, ItemWithAuthor } from '@/types'
import type { Database } from '../types'

type Client = SupabaseClient<Database>

const AUTHOR_SELECT = 'username, display_name, avatar_url'
const ITEM_WITH_AUTHOR = `*, author:users!author_id(${AUTHOR_SELECT})`

export type ItemFilters = {
  type?: ItemType
  tags?: string[]
  sort?: 'trending' | 'popular' | 'newest'
  search?: string
  page?: number
  limit?: number
}

export async function getItems(
  client: Client,
  filters: ItemFilters = {}
): Promise<{ items: ItemWithAuthor[]; total: number }> {
  const { type, tags, sort = 'trending', search, page = 1, limit = 20 } = filters
  const offset = (page - 1) * limit

  let query = client
    .from('items')
    .select(ITEM_WITH_AUTHOR, { count: 'exact' })

  if (type) {
    query = query.eq('type', type)
  }

  if (tags && tags.length > 0) {
    query = query.overlaps('tags', tags)
  }

  if (search) {
    query = query.textSearch('name', search, { type: 'websearch' })
  }

  switch (sort) {
    case 'popular':
      query = query.order('vote_count', { ascending: false })
      break
    case 'newest':
      query = query.order('created_at', { ascending: false })
      break
    case 'trending':
    default:
      query = query
        .order('vote_count', { ascending: false })
        .order('created_at', { ascending: false })
      break
  }

  query = query.range(offset, offset + limit - 1)

  const { data, error, count } = await query

  if (error) throw error

  return {
    items: data as unknown as ItemWithAuthor[],
    total: count ?? 0,
  }
}

export async function getItemBySlug(
  client: Client,
  slug: string
): Promise<ItemWithAuthor | null> {
  const { data, error } = await client
    .from('items')
    .select(ITEM_WITH_AUTHOR)
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw error
  }

  return data as unknown as ItemWithAuthor
}

export async function getItemsByAuthor(
  client: Client,
  authorId: string
): Promise<ItemWithAuthor[]> {
  const { data, error } = await client
    .from('items')
    .select(ITEM_WITH_AUTHOR)
    .eq('author_id', authorId)
    .order('created_at', { ascending: false })

  if (error) throw error

  return data as unknown as ItemWithAuthor[]
}

export async function getTrendingItems(
  client: Client,
  limit = 10
): Promise<ItemWithAuthor[]> {
  const { data, error } = await client
    .from('items')
    .select(ITEM_WITH_AUTHOR)
    .order('vote_count', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) throw error

  return data as unknown as ItemWithAuthor[]
}

export async function getNewestItems(
  client: Client,
  limit = 10
): Promise<ItemWithAuthor[]> {
  const { data, error } = await client
    .from('items')
    .select(ITEM_WITH_AUTHOR)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) throw error

  return data as unknown as ItemWithAuthor[]
}
