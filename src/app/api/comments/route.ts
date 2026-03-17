import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { createCommentSchema } from '@/lib/validators/comment'
import { getCommentsByItem, createComment } from '@/lib/supabase/queries/comments'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const itemId = searchParams.get('item_id')
    if (!itemId) {
      return NextResponse.json({ error: 'item_id is required' }, { status: 400 })
    }

    const client = await createServerSupabaseClient()
    const comments = await getCommentsByItem(client, itemId)

    return NextResponse.json(comments)
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = createCommentSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    }

    const client = await createServerSupabaseClient()
    const { data: { user } } = await client.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const comment = await createComment(client, user.id, parsed.data)

    return NextResponse.json(comment, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
