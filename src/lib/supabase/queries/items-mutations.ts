import type { SupabaseClient } from '@supabase/supabase-js'
import type { Item } from '@/types'
import type { Database } from '../types'

type Client = SupabaseClient<Database>

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 100)
}

export async function generateUniqueSlug(client: Client, name: string): Promise<string> {
  const base = slugify(name)
  if (!base) throw new Error('Cannot generate slug from empty name')

  const { data } = await client
    .from('items')
    .select('slug')
    .eq('slug', base)
    .maybeSingle()

  if (!data) return base

  for (let i = 2; i <= 100; i++) {
    const candidate = `${base}-${i}`
    const { data: existing } = await client
      .from('items')
      .select('slug')
      .eq('slug', candidate)
      .maybeSingle()

    if (!existing) return candidate
  }

  throw new Error('Could not generate a unique slug')
}

export async function createItem(
  client: Client,
  data: {
    slug: string
    name: string
    type: string
    description: string
    short_description: string
    repo_url: string
    install_command: string
    author_id: string
    tags: string[]
  }
): Promise<Item> {
  // Cast needed: Supabase types lack Relationships for insert+select chaining
  const { data: inserted, error: insertError } = await (client
    .from('items') as ReturnType<Client['from']>)
    .insert(data as Record<string, unknown>)
    .select('id')
    .single()

  if (insertError) throw insertError

  const { data: item, error: fetchError } = await client
    .from('items')
    .select('*')
    .eq('id', (inserted as unknown as { id: string }).id)
    .single()

  if (fetchError) throw fetchError

  return item as unknown as Item
}

export async function deleteItem(client: Client, itemId: string): Promise<void> {
  const { error } = await client
    .from('items')
    .delete()
    .eq('id', itemId)

  if (error) throw error
}
