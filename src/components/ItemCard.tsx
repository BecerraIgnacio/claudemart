"use client";

import type { ReactNode } from "react";
import { ThumbsUp } from "lucide-react";

export type ItemType = "agent" | "skill" | "plugin" | "pack";

export interface ItemCardProps {
  name: string;
  author: string;
  type: ItemType;
  description: string;
  tags: string[];
  votes: number;
  icon: ReactNode;
}

const typeColors: Record<ItemType, { bg: string; text: string; dot: string; hex: string; glow: string; hoverRing: string }> = {
  agent: { bg: "bg-orange-500/10 text-orange-400", text: "text-orange-400", dot: "bg-orange-400", hex: "#fb923c", glow: "rgba(251,146,60,0.4)", hoverRing: "rgba(251,146,60,0.2)" },
  skill: { bg: "bg-blue-500/10 text-blue-400", text: "text-blue-400", dot: "bg-blue-400", hex: "#60a5fa", glow: "rgba(96,165,250,0.4)", hoverRing: "rgba(96,165,250,0.2)" },
  plugin: { bg: "bg-purple-500/10 text-purple-400", text: "text-purple-400", dot: "bg-purple-400", hex: "#c084fc", glow: "rgba(192,132,252,0.4)", hoverRing: "rgba(192,132,252,0.2)" },
  pack: { bg: "bg-green-500/10 text-green-400", text: "text-green-400", dot: "bg-green-400", hex: "#4ade80", glow: "rgba(74,222,128,0.4)", hoverRing: "rgba(74,222,128,0.2)" },
};

export function ItemCard({ name, author, type, description, tags, votes, icon, onClick }: ItemCardProps & { onClick?: () => void }) {
  const colors = typeColors[type];

  return (
    <div
      className="group relative rounded-2xl p-6 transition-all duration-300 cursor-pointer backdrop-blur-md"
      onClick={onClick}
      style={{
        background: "linear-gradient(180deg, #0f0f11, #0a0a0c)",
        border: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 8px 24px rgba(0,0,0,0.6)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transition = "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)";
        e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
        e.currentTarget.style.boxShadow = `0 0 0 1px ${colors.hoverRing}, 0 20px 60px rgba(0,0,0,0.9), 0 0 30px ${colors.hoverRing}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transition = "transform 0.5s cubic-bezier(0.22, 0.68, 0.35, 1.0), box-shadow 0.5s cubic-bezier(0.22, 0.68, 0.35, 1.0)";
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 0 0 1px rgba(255,255,255,0.03), 0 8px 24px rgba(0,0,0,0.6)";
      }}
    >
      {/* Top row: icon + type dots */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-full bg-muted"
          style={{ color: colors.hex, filter: `drop-shadow(0 0 6px ${colors.glow})` }}
        >
          {icon}
        </div>
        <div className="flex items-center gap-1">
          <span className={`h-2.5 w-2.5 rounded-full ${colors.dot}`} />
          <span className={`h-2.5 w-2.5 rounded-full ${colors.dot} opacity-60`} />
          <span className={`h-2.5 w-2.5 rounded-full ${colors.dot} opacity-30`} />
        </div>
      </div>

      {/* Author */}
      <div className="flex items-center gap-2 mb-3">
        <div className="h-5 w-5 rounded-full bg-muted-foreground/30" />
        <span className="text-sm text-muted-foreground">{author}</span>
      </div>

      {/* Headline */}
      <h3 className="text-lg font-semibold text-card-foreground mb-1">{name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors.bg}`}>
          {type}
        </span>
        {tags.slice(0, 3).map((tag) => (
          <span key={tag} className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
            {tag}
          </span>
        ))}
      </div>

      {/* Bottom row: votes + add button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <ThumbsUp className="h-4 w-4" />
          {votes}
        </div>
        <button className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-all hover:bg-primary/80 opacity-0 group-hover:opacity-100">
          + Add
        </button>
      </div>
    </div>
  );
}
