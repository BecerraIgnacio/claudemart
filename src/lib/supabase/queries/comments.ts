import type { SupabaseClient } from '@supabase/supabase-js'
import type { CommentWithAuthor } from '@/types/comment'
import type { CreateComment } from '@/lib/validators/comment'
import type { Database } from '../types'

type Client = SupabaseClient<Database>

const COMMENT_WITH_AUTHOR = '*, author:users!user_id(username, display_name, avatar_url)' as const

export async function getCommentsByItem(
  client: Client,
  itemId: string
): Promise<CommentWithAuthor[]> {
  const { data, error } = await client
    .from('comments')
    .select(COMMENT_WITH_AUTHOR)
    .eq('item_id', itemId)
    .order('created_at', { ascending: true })

  if (error) throw error
  return data as unknown as CommentWithAuthor[]
}

export async function createComment(
  client: Client,
  userId: string,
  input: CreateComment
): Promise<CommentWithAuthor> {
  // Cast needed: Supabase types lack Relationships for insert+select chaining
  const { data: inserted, error: insertError } = await (client
    .from('comments') as ReturnType<Client['from']>)
    .insert({
      user_id: userId,
      item_id: input.item_id,
      parent_id: input.parent_id ?? null,
      body: input.body,
    } as Record<string, unknown>)
    .select('id')
    .single()

  if (insertError) throw insertError

  const { data: comment, error: fetchError } = await client
    .from('comments')
    .select(COMMENT_WITH_AUTHOR)
    .eq('id', (inserted as unknown as { id: string }).id)
    .single()

  if (fetchError) throw fetchError
  return comment as unknown as CommentWithAuthor
}

export async function updateComment(
  client: Client,
  commentId: string,
  body: string
): Promise<CommentWithAuthor> {
  const { error: updateError } = await (client
    .from('comments') as ReturnType<Client['from']>)
    .update({ body } as Record<string, unknown>)
    .eq('id', commentId)

  if (updateError) throw updateError

  const { data: comment, error: fetchError } = await client
    .from('comments')
    .select(COMMENT_WITH_AUTHOR)
    .eq('id', commentId)
    .single()

  if (fetchError) throw fetchError
  return comment as unknown as CommentWithAuthor
}

export async function deleteComment(
  client: Client,
  commentId: string
): Promise<void> {
  const { error } = await client
    .from('comments')
    .delete()
    .eq('id', commentId)

  if (error) throw error
}
