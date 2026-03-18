import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { addBundleItemSchema } from '@/lib/validators/bundle'
import { getBundleById, addItemToBundle, removeItemFromBundle } from '@/lib/supabase/queries/bundles'

type RouteContext = { params: Promise<{ id: string }> }

export async function POST(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params
    const body = await request.json()
    const parsed = addBundleItemSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    }

    const client = await createServerSupabaseClient()
    const { data: { user } } = await client.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify bundle ownership
    const { data: existing, error: fetchError } = await client
      .from('bundles')
      .select('author_id')
      .eq('id', id)
      .single()

    if (fetchError || !existing) {
      return NextResponse.json({ error: 'Bundle not found' }, { status: 404 })
    }
    if ((existing as { author_id: string }).author_id !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Verify item exists
    const { data: item, error: itemError } = await client
      .from('items')
      .select('id')
      .eq('id', parsed.data.item_id)
      .single()

    if (itemError || !item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 })
    }

    await addItemToBundle(client, id, parsed.data.item_id)

    const bundle = await getBundleById(client, id)

    return NextResponse.json(bundle, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params
    const body = await request.json()
    const parsed = addBundleItemSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    }

    const client = await createServerSupabaseClient()
    const { data: { user } } = await client.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify bundle ownership
    const { data: existing, error: fetchError } = await client
      .from('bundles')
      .select('author_id')
      .eq('id', id)
      .single()

    if (fetchError || !existing) {
      return NextResponse.json({ error: 'Bundle not found' }, { status: 404 })
    }
    if ((existing as { author_id: string }).author_id !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    await removeItemFromBundle(client, id, parsed.data.item_id)

    const bundle = await getBundleById(client, id)

    return NextResponse.json(bundle)
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
