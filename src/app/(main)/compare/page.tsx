import type { Metadata } from "next"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { getItemBySlug } from "@/lib/supabase/queries/items"
import { isUserPro } from "@/lib/supabase/queries/subscriptions"
import { CompareTable } from "@/components/compare-table"
import { ProGate } from "@/components/pro-gate"
import { GitCompareArrows } from "lucide-react"
import type { ItemWithAuthor } from "@/types"

export const metadata: Metadata = {
  title: "Compare — Claude Code Marketplace",
  description: "Compare Claude Code agents, skills, and plugins side by side",
}

type Props = {
  searchParams: Promise<{ items?: string }>
}

export default async function ComparePage({ searchParams }: Props) {
  const { items: itemSlugs } = await searchParams

  if (!itemSlugs) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <GitCompareArrows className="mx-auto h-12 w-12 text-muted-foreground/30 mb-4" />
        <h1 className="text-2xl font-bold mb-2">Compare Items</h1>
        <p className="text-muted-foreground">
          Select items to compare from the browse page using the compare button on each card.
        </p>
      </div>
    )
  }

  const slugs = itemSlugs.split(",").slice(0, 4)

  if (slugs.length < 2) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-2">Compare Items</h1>
        <p className="text-muted-foreground">Select at least 2 items to compare.</p>
      </div>
    )
  }

  const client = await createServerSupabaseClient()

  // Check PRO status
  const { data: { user: authUser } } = await client.auth.getUser()
  const pro = authUser ? await isUserPro(client, authUser.id) : false

  // Fetch items
  const itemPromises = slugs.map((slug) => getItemBySlug(client, slug))
  const results = await Promise.all(itemPromises)
  const items = results.filter((item): item is ItemWithAuthor => item !== null)

  if (items.length < 2) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-2">Compare Items</h1>
        <p className="text-muted-foreground">Some items could not be found. Please try again.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <GitCompareArrows className="h-6 w-6 text-blue-400" />
          <h1 className="text-2xl font-bold">Compare</h1>
          <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-400">
            PRO
          </span>
        </div>
        <p className="text-muted-foreground">
          Side-by-side comparison of {items.length} items
        </p>
      </div>

      {pro ? (
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(180deg, #0f0f11, #0a0a0c)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <CompareTable items={items} />
        </div>
      ) : (
        <ProGate feature="Compare" initialIsPro={pro}>
          <CompareTable items={items} />
        </ProGate>
      )}
    </div>
  )
}
