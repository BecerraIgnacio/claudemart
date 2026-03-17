import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { castVoteSchema, removeVoteSchema } from '@/lib/validators/vote'
import { castVote, removeVote, getItemVoteCount } from '@/lib/supabase/queries/votes'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = castVoteSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    }

    const client = await createServerSupabaseClient()
    const { data: { user } } = await client.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await castVote(client, user.id, parsed.data.item_id, parsed.data.value)
    const vote_count = await getItemVoteCount(client, parsed.data.item_id)

    return NextResponse.json({ vote_count })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json()
    const parsed = removeVoteSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    }

    const client = await createServerSupabaseClient()
    const { data: { user } } = await client.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await removeVote(client, user.id, parsed.data.item_id)
    const vote_count = await getItemVoteCount(client, parsed.data.item_id)

    return NextResponse.json({ vote_count })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
