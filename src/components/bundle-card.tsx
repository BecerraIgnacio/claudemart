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
      className="bg-surface-container-low rounded-xl p-6 relative overflow-hidden group hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all cursor-pointer border border-outline-variant/5 block flex flex-col justify-between"
    >
      <div>
        {/* Top row: icon + item count */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-surface-container-high rounded-xl flex-shrink-0 flex items-center justify-center border border-outline-variant/20 text-green-400 group-hover:text-primary transition-colors">
            <Package className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <span className="inline-flex items-center rounded bg-green-500/10 px-2 py-0.5 text-[10px] font-mono text-green-400 uppercase tracking-wider">
            {bundle.item_count} {bundle.item_count === 1 ? "item" : "items"}
          </span>
        </div>

        {/* Author */}
        <div className="flex items-center gap-2 mb-3">
          {bundle.author.avatar_url ? (
            <Image src={bundle.author.avatar_url} alt="" width={20} height={20} className="rounded-full" />
          ) : (
            <div className="h-5 w-5 rounded-full bg-surface-container-high border border-outline-variant/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-[12px] text-on-surface-variant">person</span>
            </div>
          )}
          <span className="text-sm text-primary">{bundle.author.username}</span>
        </div>

        {/* Headline */}
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">{bundle.name}</h3>
        <p className="text-sm text-on-surface-variant font-light line-clamp-2 mb-4">{bundle.description}</p>
      </div>

      <div>
        {/* Type breakdown */}
        {breakdown.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {breakdown.map(({ label, dot }) => (
              <span key={label} className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
                {label}
              </span>
            ))}
          </div>
        )}

        {/* Tags */}
        {bundle.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {bundle.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="inline-flex items-center rounded px-2 py-0.5 text-[10px] text-primary-dim bg-surface-container-high border border-primary/10">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
