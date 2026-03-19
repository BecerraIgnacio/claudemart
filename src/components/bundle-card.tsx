import Image from "next/image"
import Link from "next/link"
import { Package } from "lucide-react"
import type { BundleListItem } from "@/lib/supabase/queries/bundles"

const TYPE_LABELS: Record<string, string> = {
  agent: "agent",
  skill: "skill",
  plugin: "plugin",
  pack: "pack",
}

const TYPE_DOT_COLORS: Record<string, string> = {
  agent: "bg-orange-400",
  skill: "bg-blue-400",
  plugin: "bg-purple-400",
  pack: "bg-green-400",
}

function formatTypeBreakdown(type_counts: BundleListItem["type_counts"]): { label: string; dot: string }[] {
  return Object.entries(type_counts)
    .filter(([, count]) => count && count > 0)
    .map(([type, count]) => ({
      label: `${count} ${TYPE_LABELS[type] ?? type}${count! > 1 ? "s" : ""}`,
      dot: TYPE_DOT_COLORS[type] ?? "bg-muted-foreground",
    }))
}

export function BundleCard({ bundle }: { bundle: BundleListItem }) {
  const breakdown = formatTypeBreakdown(bundle.type_counts)

  return (
    <Link
      href={`/bundle/${bundle.slug}`}
      className="group relative block rounded-2xl p-6 transition-all duration-300 cursor-pointer backdrop-blur-md hover:-translate-y-2 hover:scale-[1.02]"
      style={{
        background: "linear-gradient(180deg, #0f0f11, #0a0a0c)",
        border: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 8px 24px rgba(0,0,0,0.6)",
      }}
    >
      {/* Top row: icon + item count */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-full bg-muted"
          style={{ color: "#4ade80", filter: "drop-shadow(0 0 6px rgba(74,222,128,0.4))" }}
        >
          <Package className="h-6 w-6" />
        </div>
        <span className="inline-flex items-center rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-400">
          {bundle.item_count} {bundle.item_count === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-2 mb-3">
        {bundle.author.avatar_url ? (
          <Image src={bundle.author.avatar_url} alt="" width={20} height={20} className="rounded-full" />
        ) : (
          <div className="h-5 w-5 rounded-full bg-muted-foreground/30" />
        )}
        <span className="text-sm text-muted-foreground">{bundle.author.username}</span>
      </div>

      {/* Headline */}
      <h3 className="text-lg font-semibold text-card-foreground mb-1">{bundle.name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">{bundle.description}</p>

      {/* Type breakdown */}
      {breakdown.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {breakdown.map(({ label, dot }) => (
            <span key={label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className={`h-2 w-2 rounded-full ${dot}`} />
              {label}
            </span>
          ))}
        </div>
      )}

      {/* Tags */}
      {bundle.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {bundle.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}
