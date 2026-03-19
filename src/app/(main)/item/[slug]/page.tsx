import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { getItemBySlug } from "@/lib/supabase/queries/items"
import { ItemDetailHeader } from "@/components/item-detail-header"
import { InstallCommand } from "@/components/install-command"
import { MarkdownRenderer } from "@/components/markdown-renderer"
import { getUserVote } from "@/lib/supabase/queries/votes"
import { CommentList } from "@/components/comment-list"
import { DeleteItemButton } from "@/components/delete-item-button"
import { AddToStackButton } from "@/components/add-to-stack-button"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const client = await createServerSupabaseClient()
  const item = await getItemBySlug(client, slug)

  if (!item) {
    return { title: "Item not found — Claude Code Marketplace" }
  }

  return {
    title: `${item.name} — Claude Code Marketplace`,
    description: item.short_description,
  }
}

export default async function ItemDetailPage({ params }: Props) {
  const { slug } = await params
  const client = await createServerSupabaseClient()
  const item = await getItemBySlug(client, slug)

  if (!item) notFound()

  let userVote: 1 | -1 | null = null
  const { data: { user: authUser } } = await client.auth.getUser()
  if (authUser) {
    const vote = await getUserVote(client, authUser.id, item.id)
    userVote = vote?.value ?? null
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <ItemDetailHeader item={item} userVote={userVote} />

      {/* Install command + Add to Stack */}
      <section className="mt-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Install
          </h2>
          <AddToStackButton
            item={{
              id: item.id,
              name: item.name,
              slug: item.slug,
              type: item.type,
              install_command: item.install_command,
            }}
            size="md"
          />
        </div>
        <InstallCommand command={item.install_command} itemId={item.id} />
      </section>

      {/* Description / README */}
      {item.description && (
        <section className="mt-8">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">
            About
          </h2>
          <MarkdownRenderer content={item.description} />
        </section>
      )}

      {/* Tags */}
      {item.tags.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">
            Tags
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Comments */}
      <CommentList itemId={item.id} currentUserId={authUser?.id} />

      {/* Delete (author only) */}
      {authUser?.id === item.author_id && (
        <section className="mt-12 flex justify-end border-t border-border pt-6">
          <DeleteItemButton itemId={item.id} />
        </section>
      )}
    </div>
  )
}
