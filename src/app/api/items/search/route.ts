import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { getItems } from '@/lib/supabase/queries/items'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const q = searchParams.get('q')?.trim()
    const limit = Math.min(Number(searchParams.get('limit') ?? 10), 50)

    if (!q) {
      return NextResponse.json({ items: [] })
    }

    const client = await createServerSupabaseClient()
    const { items } = await getItems(client, { search: q, limit })

    return NextResponse.json({ items })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
