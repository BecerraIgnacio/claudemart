"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { usePathname, useSearchParams } from "next/navigation"
import { useUser } from "@/lib/hooks/use-user"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { startGitHubSignIn } from "@/lib/auth/start-github-sign-in"

export function CommentForm({
  itemId,
  parentId,
  onCancel,
}: {
  itemId: string
  parentId?: string
  onCancel?: () => void
}) {
  const { isAuthenticated, loading } = useUser()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [body, setBody] = useState("")
  const [submitting, setSubmitting] = useState(false)

  if (loading) return null

  if (!isAuthenticated) {
    return (
      <p className="text-sm text-muted-foreground">
        <button
          type="button"
          onClick={() => {
            const query = searchParams.toString()
            const next = `${pathname}${query ? `?${query}` : ""}`
            void startGitHubSignIn(next)
          }}
          className="text-primary underline underline-offset-4 hover:text-primary/80"
        >
          Sign in
        </button>{" "}
        to comment
      </p>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!body.trim() || submitting) return

    setSubmitting(true)
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          item_id: itemId,
          parent_id: parentId ?? null,
          body: body.trim(),
        }),
      })
      if (res.ok) {
        setBody("")
        onCancel?.()
        router.refresh()
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <Textarea
        placeholder={parentId ? "Write a reply..." : "Write a comment..."}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={3}
      />
      <div className="flex items-center gap-2">
        <Button type="submit" size="sm" disabled={!body.trim() || submitting}>
          {submitting ? "Posting..." : parentId ? "Reply" : "Comment"}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}
