import Image from "next/image";
import Link from "next/link";
import type { ItemWithAuthor, ItemType } from "@/types";
import { Zap, Code, Puzzle, Package } from "lucide-react";
import { VoteButtons } from "@/components/vote-buttons"
import { AddToStackButton } from "@/components/add-to-stack-button";
import { CompareButton } from "@/components/compare-button";

export const typeColors: Record<ItemType, { bg: string; text: string; dot: string; hex: string; glow: string; hoverRing: string }> = {
  agent: { bg: "bg-orange-500/10 text-orange-400", text: "text-orange-400", dot: "bg-orange-400", hex: "#fb923c", glow: "rgba(251,146,60,0.4)", hoverRing: "rgba(251,146,60,0.2)" },
  skill: { bg: "bg-blue-500/10 text-blue-400", text: "text-blue-400", dot: "bg-blue-400", hex: "#60a5fa", glow: "rgba(96,165,250,0.4)", hoverRing: "rgba(96,165,250,0.2)" },
  plugin: { bg: "bg-purple-500/10 text-purple-400", text: "text-purple-400", dot: "bg-purple-400", hex: "#c084fc", glow: "rgba(192,132,252,0.4)", hoverRing: "rgba(192,132,252,0.2)" },
  pack: { bg: "bg-green-500/10 text-green-400", text: "text-green-400", dot: "bg-green-400", hex: "#4ade80", glow: "rgba(74,222,128,0.4)", hoverRing: "rgba(74,222,128,0.2)" },
};

const typeIcons: Record<ItemType, React.ComponentType<{ className?: string }>> = {
  agent: Zap,
  skill: Code,
  plugin: Puzzle,
  pack: Package,
};

export function ItemCard({ item, userVote }: { item: ItemWithAuthor; userVote?: 1 | -1 | null }) {
  const colors = typeColors[item.type];
  const Icon = typeIcons[item.type];

  return (
    <Link
      href={`/item/${item.slug}`}
      className="group relative block rounded-2xl p-6 transition-all duration-300 cursor-pointer backdrop-blur-md hover:-translate-y-2 hover:scale-[1.02]"
      style={{
        background: "linear-gradient(180deg, #0f0f11, #0a0a0c)",
        border: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 8px 24px rgba(0,0,0,0.6)",
      }}
    >
      {/* Top row: icon + type dots */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-full bg-muted"
          style={{ color: colors.hex, filter: `drop-shadow(0 0 6px ${colors.glow})` }}
        >
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex items-center gap-2">
          <CompareButton slug={item.slug} />
          <div className="flex items-center gap-1">
            <span className={`h-2.5 w-2.5 rounded-full ${colors.dot}`} />
            <span className={`h-2.5 w-2.5 rounded-full ${colors.dot} opacity-60`} />
            <span className={`h-2.5 w-2.5 rounded-full ${colors.dot} opacity-30`} />
          </div>
        </div>
      </div>

      {/* Author */}
      <div className="flex items-center gap-2 mb-3">
        {item.author.avatar_url ? (
          <Image src={item.author.avatar_url} alt="" width={20} height={20} className="rounded-full" />
        ) : (
          <div className="h-5 w-5 rounded-full bg-muted-foreground/30" />
        )}
        <span className="text-sm text-muted-foreground">{item.author.username}</span>
      </div>

      {/* Headline */}
      <h3 className="text-lg font-semibold text-card-foreground mb-1">{item.name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.short_description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors.bg}`}>
          {item.type}
        </span>
        {item.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
            {tag}
          </span>
        ))}
      </div>

      {/* Bottom row: votes + add button */}
      <div className="flex items-center justify-between">
        <VoteButtons itemId={item.id} initialCount={item.vote_count} initialUserVote={userVote ?? null} />
        <AddToStackButton
          item={{
            id: item.id,
            name: item.name,
            slug: item.slug,
            type: item.type,
            install_command: item.install_command,
          }}
        />
      </div>
    </Link>
  );
}
