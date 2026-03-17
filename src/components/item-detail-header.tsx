import Link from "next/link"
import { Download, Calendar, ExternalLink, Zap, Code, Puzzle, Package } from "lucide-react"
import type { ItemWithAuthor, ItemType } from "@/types"
import { typeColors } from "@/lib/constants/design-tokens"
import { AvatarWithFallback } from "@/components/ui/avatar"
import { VoteButtons } from "@/components/vote-buttons"

const typeIcons: Record<ItemType, React.ComponentType<{ className?: string }>> = {
  agent: Zap,
  skill: Code,
  plugin: Puzzle,
  pack: Package,
}

function formatRelativeDate(dateString: string): string {
  const now = new Date()
  const date = new Date(dateString)
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return "Updated today"
  if (diffDays === 1) return "Updated yesterday"
  if (diffDays < 30) return `Updated ${diffDays} days ago`
  if (diffDays < 365) return `Updated ${Math.floor(diffDays / 30)} months ago`
  return `Updated ${Math.floor(diffDays / 365)} years ago`
}

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`
  return String(n)
}

export function ItemDetailHeader({ item, userVote }: { item: ItemWithAuthor; userVote?: 1 | -1 | null }) {
  const colors = typeColors[item.type]
  const Icon = typeIcons[item.type]

  return (
    <div
      className="rounded-2xl"
      style={{
        background: "linear-gradient(180deg, #131316, #0a0a0c)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: `0 0 0 1px ${colors.ring}, 0 40px 80px rgba(0,0,0,0.9), 0 0 60px ${colors.ring}`,
      }}
    >
      <div className="p-8 pb-0">
        <div className="flex items-start gap-5">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-muted"
            style={{ color: colors.hex, filter: `drop-shadow(0 0 8px ${colors.glow})` }}
          >
            <Icon className="h-8 w-8" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-card-foreground">{item.name}</h1>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors.bg}`}>
                {item.type}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">{item.short_description}</p>
            <div className="flex items-center gap-3 mt-3">
              <Link
                href={`/profile/${item.author.username}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <AvatarWithFallback
                  src={item.author.avatar_url}
                  name={item.author.display_name}
                  size="sm"
                />
                <span>{item.author.display_name || item.author.username}</span>
              </Link>
              {item.repo_url && (
                <a
                  href={item.repo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Source</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="mx-8 mt-6 flex items-center gap-6 border-b border-border/50 pb-6">
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <VoteButtons itemId={item.id} initialCount={item.vote_count} initialUserVote={userVote ?? null} />
          <span>votes</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Download className="h-4 w-4" style={{ color: colors.hex }} />
          <span className="font-medium text-card-foreground">{formatCount(item.install_count)}</span>
          <span>installs</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" style={{ color: colors.hex }} />
          <span>{formatRelativeDate(item.updated_at)}</span>
        </div>
      </div>

      <div className="p-8 pt-6" />
    </div>
  )
}
