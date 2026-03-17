"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import type { ItemType } from "./ItemCard";
import { ThumbsUp, X, Download, Calendar, User, ExternalLink } from "lucide-react";

export interface ItemDetailData {
  name: string;
  author: string;
  type: ItemType;
  description: string;
  tags: string[];
  votes: number;
  icon: ReactNode;
}

const typeColors: Record<ItemType, { bg: string; dot: string; hex: string; glow: string; ring: string }> = {
  agent: { bg: "bg-orange-500/10 text-orange-400", dot: "bg-orange-400", hex: "#fb923c", glow: "rgba(251,146,60,0.4)", ring: "rgba(251,146,60,0.2)" },
  skill: { bg: "bg-blue-500/10 text-blue-400", dot: "bg-blue-400", hex: "#60a5fa", glow: "rgba(96,165,250,0.4)", ring: "rgba(96,165,250,0.2)" },
  plugin: { bg: "bg-purple-500/10 text-purple-400", dot: "bg-purple-400", hex: "#c084fc", glow: "rgba(192,132,252,0.4)", ring: "rgba(192,132,252,0.2)" },
  pack: { bg: "bg-green-500/10 text-green-400", dot: "bg-green-400", hex: "#4ade80", glow: "rgba(74,222,128,0.4)", ring: "rgba(74,222,128,0.2)" },
};

export function ItemDetailModal({ item, onClose }: { item: ItemDetailData; onClose: () => void }) {
  const colors = typeColors[item.type];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(0,0,0,0.7)",
          backdropFilter: "blur(8px)",
        }}
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-2xl rounded-2xl backdrop-blur-md animate-in fade-in zoom-in-95 duration-300"
        style={{
          background: "linear-gradient(180deg, #131316, #0a0a0c)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: `0 0 0 1px ${colors.ring}, 0 40px 80px rgba(0,0,0,0.9), 0 0 60px ${colors.ring}`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="p-8 pb-0">
          <div className="flex items-start gap-5">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-muted"
              style={{ color: colors.hex, filter: `drop-shadow(0 0 8px ${colors.glow})` }}
            >
              {item.icon}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-2xl font-bold text-card-foreground">{item.name}</h2>
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors.bg}`}>
                  {item.type}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-3.5 w-3.5" />
                <span>{item.author}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mx-8 mt-6 flex items-center gap-6 border-b border-border/50 pb-6">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <ThumbsUp className="h-4 w-4" style={{ color: colors.hex }} />
            <span className="font-medium text-card-foreground">{item.votes}</span>
            <span>votes</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Download className="h-4 w-4" style={{ color: colors.hex }} />
            <span className="font-medium text-card-foreground">2.4k</span>
            <span>installs</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" style={{ color: colors.hex }} />
            <span>Updated 3 days ago</span>
          </div>
        </div>

        {/* Description */}
        <div className="p-8 pt-6">
          <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">About</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {item.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                {tag}
              </span>
            ))}
          </div>

          {/* Install command */}
          <div className="mt-6">
            <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">Install</h3>
            <div
              className="flex items-center justify-between rounded-xl px-4 py-3"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <code className="text-sm text-card-foreground">
                claude install {item.author}/{item.name.toLowerCase().replace(/\s+/g, "-")}
              </code>
              <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                Copy
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex items-center gap-3">
            <button
              className="flex-1 rounded-xl py-3 text-sm font-medium transition-all"
              style={{
                background: colors.hex,
                color: "#000",
                boxShadow: `0 0 20px ${colors.glow}`,
              }}
            >
              + Add to workspace
            </button>
            <button className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:border-border transition-colors">
              <ExternalLink className="h-4 w-4" />
              Source
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
