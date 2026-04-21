import Link from "next/link";
import type { ItemWithAuthor, ItemType } from "@/types";
import { Zap, Code, Puzzle, Package } from "lucide-react";
import { VoteButtons } from "@/components/vote-buttons"
import { AddToStackButton } from "@/components/add-to-stack-button";
import { CompareButton } from "@/components/compare-button";

export const typeColors: Record<ItemType, { ring: string; text: string; bg: string; icon: string }> = {
  agent: { ring: "focus:ring-orange-500", text: "text-orange-400", bg: "bg-orange-500/10", icon: "text-[#fb923c]" },
  skill: { ring: "focus:ring-blue-500", text: "text-blue-400", bg: "bg-blue-500/10", icon: "text-[#60a5fa]" },
  plugin: { ring: "focus:ring-purple-500", text: "text-purple-400", bg: "bg-purple-500/10", icon: "text-[#c084fc]" },
  pack: { ring: "focus:ring-green-500", text: "text-green-400", bg: "bg-green-500/10", icon: "text-[#4ade80]" },
};

const typeIcons: Record<ItemType, React.ComponentType<{ className?: string, style?: React.CSSProperties }>> = {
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
      className="bg-surface-container-low rounded-xl p-6 flex flex-col sm:flex-row items-start gap-6 sm:gap-8 border border-outline-variant/5 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all group block"
    >
      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-surface-container-high rounded-xl flex-shrink-0 flex items-center justify-center border border-outline-variant/20 relative">
        <Icon className={`w-8 h-8 sm:w-10 sm:h-10 ${colors.icon}`} />
      </div>

      <div className="flex-grow w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start mb-3 gap-2">
          <div>
            <div className="flex items-center gap-3 mb-1.5 flex-wrap">
              <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{item.name}</h3>
              <span className={`px-2 py-0.5 ${colors.bg} ${colors.text} text-[9px] rounded-full font-bold uppercase tracking-tighter`}>
                {item.type}
              </span>
            </div>
            <p className="text-sm text-on-surface-variant font-light line-clamp-2">{item.short_description}</p>
          </div>
          <div className="text-left sm:text-right shrink-0 mt-2 sm:mt-0">
            <div className="flex items-center gap-1.5 text-primary-dim mb-1" onClick={(e) => e.preventDefault()}>
              <VoteButtons itemId={item.id} initialCount={item.vote_count} initialUserVote={userVote ?? null} />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between mt-4 sm:mt-6 gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5 text-[11px] text-on-surface-variant">
              <span className="material-symbols-outlined text-[14px]">download</span>
              {item.install_count.toLocaleString()} Installs
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-on-surface-variant">
              <span className="material-symbols-outlined text-[14px]">sell</span>
              {item.tags && item.tags.length > 0 ? item.tags[0] : "General"}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-primary">
              <span className="material-symbols-outlined text-[14px]">account_circle</span>
              {item.author.username}
            </span>
          </div>

          <div className="flex items-center gap-2" onClick={(e) => e.preventDefault()}>
            <CompareButton slug={item.slug} />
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
        </div>
      </div>
    </Link>
  );
}
