"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { CommentWithAuthor } from "@/types/comment"
import { AvatarWithFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CommentForm } from "@/components/comment-form"
import { MessageSquare, Pencil, Trash2 } from "lucide-react"

function timeAgo(dateStr: string): string {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000)
  if (seconds < 60) return "just now"
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString()
}

export function CommentItem({
  comment,
  replies,
  currentUserId,
}: {
  comment: CommentWithAuthor
  replies: CommentWithAuthor[]
  currentUserId?: string
}) {
  const router = useRouter()
  const [editing, setEditing] = useState(false)
  const [editBody, setEditBody] = useState(comment.body)
  const [saving, setSaving] = useState(false)
  const [replying, setReplying] = useState(false)

  const isAuthor = currentUserId === comment.user_id

  async function handleEdit() {
    if (!editBody.trim() || saving) return
    setSaving(true)
    try {
      const res = await fetch(`/api/comments/${comment.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: editBody.trim() }),
      })
      if (res.ok) {
        setEditing(false)
        router.refresh()
      }
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirm("Delete this comment?")) return
    const res = await fetch(`/api/comments/${comment.id}`, {
      method: "DELETE",
    })
    if (res.ok) router.refresh()
  }

  return (
    <div className="group">
      <div className="flex gap-3">
        <AvatarWithFallback
          src={comment.author.avatar_url}
          name={comment.author.display_name}
          size="sm"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{comment.author.display_name}</span>
            <span className="text-xs text-muted-foreground">@{comment.author.username}</span>
            <span className="text-xs text-muted-foreground">{timeAgo(comment.created_at)}</span>
          </div>

          {editing ? (
            <div className="mt-2 space-y-2">
              <Textarea
                value={editBody}
                onChange={(e) => setEditBody(e.target.value)}
                rows={3}
              />
              <div className="flex items-center gap-2">
                <Button size="sm" onClick={handleEdit} disabled={!editBody.trim() || saving}>
                  {saving ? "Saving..." : "Save"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditing(false)
                    setEditBody(comment.body)
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-sm text-foreground/90 whitespace-pre-wrap">{comment.body}</p>
          )}

          {!editing && (
            <div className="mt-1.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {currentUserId && (
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => setReplying(!replying)}
                >
                  <MessageSquare className="size-3" />
                  Reply
                </Button>
              )}
              {isAuthor && (
                <>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => setEditing(true)}
                  >
                    <Pencil className="size-3" />
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={handleDelete}
                  >
                    <Trash2 className="size-3" />
                    Delete
                  </Button>
                </>
              )}
            </div>
          )}

          {replying && (
            <div className="mt-3">
              <CommentForm
                itemId={comment.item_id}
                parentId={comment.id}
                onCancel={() => setReplying(false)}
              />
            </div>
          )}
        </div>
      </div>

      {replies.length > 0 && (
        <div className="ml-9 mt-3 space-y-4 border-l border-border pl-4">
          {replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              replies={[]}
              currentUserId={currentUserId}
            />
          ))}
        </div>
      )}
    </div>
  )
}
