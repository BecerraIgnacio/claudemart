import type { SupabaseClient } from '@supabase/supabase-js'
import type { Bundle, BundleWithItems } from '@/types/bundle'
import type { ItemType } from '@/types/item'
import type { Database } from '../types'

type Client = SupabaseClient<Database>

const AUTHOR_SELECT = 'username, display_name, avatar_url'
const BUNDLE_WITH_ITEMS = `*, author:users!author_id(${AUTHOR_SELECT}), bundle_items(item:items(*, author:users!author_id(${AUTHOR_SELECT})))`
const BUNDLE_WITH_TYPES = `*, author:users!author_id(${AUTHOR_SELECT}), bundle_items(item:items(type))`

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 100)
}

async function generateUniqueBundleSlug(client: Client, name: string): Promise<string> {
  const base = slugify(name)
  if (!base) throw new Error('Cannot generate slug from empty name')

  const { data } = await client
    .from('bundles')
    .select('slug')
    .eq('slug', base)
    .maybeSingle()

  if (!data) return base

  for (let i = 2; i <= 100; i++) {
    const candidate = `${base}-${i}`
    const { data: existing } = await client
      .from('bundles')
      .select('slug')
      .eq('slug', candidate)
      .maybeSingle()

    if (!existing) return candidate
  }

  throw new Error('Could not generate a unique slug')
}

export type BundleFilters = {
  page?: number
  limit?: number
  search?: string
  tags?: string[]
}

export type BundleListItem = Bundle & {
  author: BundleWithItems['author']
  item_count: number
  type_counts: Partial<Record<ItemType, number>>
}

export async function getBundles(
  client: Client,
  filters: BundleFilters = {}
): Promise<{ bundles: BundleListItem[]; total: number }> {
  const { page = 1, limit = 20, search, tags } = filters
  const offset = (page - 1) * limit

  let query = client
    .from('bundles')
    .select(BUNDLE_WITH_TYPES, { count: 'exact' })

  if (search) {
    query = query.textSearch('name', search, { type: 'websearch' })
  }

  if (tags && tags.length > 0) {
    query = query.overlaps('tags', tags)
  }

  query = query
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  const { data, error, count } = await query

  if (error) throw error

  const bundles = (data as unknown as (Bundle & {
    author: BundleWithItems['author']
    bundle_items: { item: { type: ItemType } }[]
  })[]).map(({ bundle_items, ...rest }) => {
    const type_counts: Partial<Record<ItemType, number>> = {}
    for (const bi of bundle_items) {
      const t = bi.item.type
      type_counts[t] = (type_counts[t] ?? 0) + 1
    }
    return {
      ...rest,
      item_count: bundle_items.length,
      type_counts,
    }
  })

  return { bundles, total: count ?? 0 }
}

export async function getBundleById(
  client: Client,
  id: string
): Promise<BundleWithItems | null> {
  const { data, error } = await client
    .from('bundles')
    .select(BUNDLE_WITH_ITEMS)
    .eq('id', id)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw error
  }

  const raw = data as unknown as Bundle & {
    author: BundleWithItems['author']
    bundle_items: { item: BundleWithItems['items'][number] }[]
  }

  return {
    ...raw,
    items: raw.bundle_items.map((bi) => bi.item),
    bundle_items: undefined,
  } as unknown as BundleWithItems
}

export async function getBundleBySlug(
  client: Client,
  slug: string
): Promise<BundleWithItems | null> {
  const { data, error } = await client
    .from('bundles')
    .select(BUNDLE_WITH_ITEMS)
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw error
  }

  const raw = data as unknown as Bundle & {
    author: BundleWithItems['author']
    bundle_items: { item: BundleWithItems['items'][number] }[]
  }

  return {
    ...raw,
    items: raw.bundle_items.map((bi) => bi.item),
    bundle_items: undefined,
  } as unknown as BundleWithItems
}

export async function createBundle(
  client: Client,
  { name, description, tags, author_id }: { name: string; description: string; tags?: string[]; author_id: string }
): Promise<Bundle> {
  const slug = await generateUniqueBundleSlug(client, name)

  const { data, error } = await (client
    .from('bundles') as ReturnType<Client['from']>)
    .insert({ name, description, tags: tags ?? [], slug, author_id } as Record<string, unknown>)
    .select('*')
    .single()

  if (error) throw error

  return data as unknown as Bundle
}

export async function updateBundle(
  client: Client,
  id: string,
  updates: { name?: string; description?: string }
): Promise<Bundle> {
  const { data, error } = await (client
    .from('bundles') as ReturnType<Client['from']>)
    .update(updates as Record<string, unknown>)
    .eq('id', id)
    .select('*')
    .single()

  if (error) throw error

  return data as unknown as Bundle
}

export async function deleteBundle(client: Client, id: string): Promise<void> {
  const { error } = await client
    .from('bundles')
    .delete()
    .eq('id', id)

  if (error) throw error
}

export async function addItemToBundle(
  client: Client,
  bundleId: string,
  itemId: string
): Promise<void> {
  const { error } = await (client
    .from('bundle_items') as ReturnType<Client['from']>)
    .insert({ bundle_id: bundleId, item_id: itemId } as Record<string, unknown>)

  if (error) throw error
}

export async function removeItemFromBundle(
  client: Client,
  bundleId: string,
  itemId: string
): Promise<void> {
  const { error } = await client
    .from('bundle_items')
    .delete()
    .eq('bundle_id', bundleId)
    .eq('item_id', itemId)

  if (error) throw error
}
