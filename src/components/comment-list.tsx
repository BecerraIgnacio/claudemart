import { createServerSupabaseClient } from "@/lib/supabase/server"
import { getCommentsByItem } from "@/lib/supabase/queries/comments"
import { CommentItem } from "@/components/comment-item"
import { CommentForm } from "@/components/comment-form"
import { EmptyState } from "@/components/ui/empty-state"
import { MessageSquare } from "lucide-react"
import type { CommentWithAuthor } from "@/types/comment"

export async function CommentList({
  itemId,
  currentUserId,
}: {
  itemId: string
  currentUserId?: string
}) {
  const client = await createServerSupabaseClient()
  const comments = await getCommentsByItem(client, itemId)

  const topLevel: CommentWithAuthor[] = []
  const repliesMap = new Map<string, CommentWithAuthor[]>()

  for (const comment of comments) {
    if (!comment.parent_id) {
      topLevel.push(comment)
    } else {
      const existing = repliesMap.get(comment.parent_id) ?? []
      existing.push(comment)
      repliesMap.set(comment.parent_id, existing)
    }
  }

  return (
    <section className="mt-8">
      <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
        Comments ({comments.length})
      </h2>

      {topLevel.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No comments yet"
          description="Be the first to share your thoughts"
        />
      ) : (
        <div className="space-y-6">
          {topLevel.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              replies={repliesMap.get(comment.id) ?? []}
              currentUserId={currentUserId}
            />
          ))}
        </div>
      )}

      <div className="mt-6">
        <CommentForm itemId={itemId} />
      </div>
    </section>
  )
}
