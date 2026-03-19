import type { Metadata } from "next"
import { Package, Download, Users } from "lucide-react"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { getTimelineData, getMarketplaceStats } from "@/lib/supabase/queries/timeline"
import { getNewestItems } from "@/lib/supabase/queries/items"
import { TimelineChart } from "@/components/timeline-chart"
import { ItemGrid } from "@/components/ItemGrid"

export const metadata: Metadata = {
  title: "Timeline | Claudemart",
  description: "See community growth and publishing trends on the Claude Code Marketplace",
}

const STAT_CARDS = [
  { key: "totalItems" as const, icon: Package, label: "Total Items" },
  { key: "totalInstalls" as const, icon: Download, label: "Total Installs" },
  { key: "totalUsers" as const, icon: Users, label: "Total Users" },
]

const cardStyle = {
  background: "linear-gradient(180deg, #131316, #0a0a0c)",
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow:
    "0 0 0 1px rgba(249,115,22,0.1), 0 40px 80px rgba(0,0,0,0.9), 0 0 60px rgba(249,115,22,0.05)",
}

export default async function TimelinePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const granularity = (
    typeof params.g === "string" && ["day", "week", "month"].includes(params.g)
      ? params.g
      : "week"
  ) as "day" | "week" | "month"

  const supabase = await createServerSupabaseClient()

  const [timeline, stats, newest] = await Promise.all([
    getTimelineData(supabase, granularity),
    getMarketplaceStats(supabase),
    getNewestItems(supabase, 4),
  ])

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">Timeline</h1>
      <p className="text-muted-foreground mb-8">
        Community growth and publishing trends.
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {STAT_CARDS.map(({ key, icon: Icon, label }) => (
          <div
            key={key}
            className="rounded-2xl p-6 flex items-center gap-4"
            style={cardStyle}
          >
            <Icon className="h-6 w-6 text-orange-500 shrink-0" />
            <div>
              <p className="text-2xl font-bold text-card-foreground">
                {stats[key]}
              </p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div
        className="rounded-2xl p-6 mb-10"
        style={cardStyle}
      >
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
          Items Published
        </h2>
        <TimelineChart data={timeline} granularity={granularity} />
      </div>

      {/* Recently published */}
      {newest.length > 0 && (
        <div>
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
            Recently Published
          </h2>
          <ItemGrid items={newest} />
        </div>
      )}
    </div>
  )
}
