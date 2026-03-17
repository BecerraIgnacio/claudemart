"use client";

import type { ReactNode } from "react";
import type { ItemType } from "./ItemCard";

export interface FeaturedCardProps {
  name: string;
  type: ItemType;
  typeLabel: string;
  description: string;
  version: string;
  installs: number;
  maxInstalls: number;
  icon: ReactNode;
  subtitle: string;
}

const typeColors: Record<ItemType, { bg: string; hoverRing: string; hoverGlow: string }> = {
  agent: { bg: "bg-orange-600", hoverRing: "rgba(251,146,60,0.2)", hoverGlow: "rgba(251,146,60,0.15)" },
  skill: { bg: "bg-blue-600", hoverRing: "rgba(96,165,250,0.2)", hoverGlow: "rgba(96,165,250,0.15)" },
  plugin: { bg: "bg-purple-600", hoverRing: "rgba(192,132,252,0.2)", hoverGlow: "rgba(192,132,252,0.15)" },
  pack: { bg: "bg-green-600", hoverRing: "rgba(74,222,128,0.2)", hoverGlow: "rgba(74,222,128,0.15)" },
};

export function FeaturedCard({
  name,
  type,
  typeLabel,
  description,
  version,
  installs,
  maxInstalls,
  icon,
  subtitle,
}: FeaturedCardProps) {
  const pct = Math.round((installs / maxInstalls) * 100);
  const colors = typeColors[type];

  return (
    <div
      className="group flex overflow-hidden rounded-2xl transition-all duration-300 backdrop-blur-md"
      style={{
        background: "linear-gradient(180deg, #0f0f11, #0a0a0c)",
        border: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 8px 24px rgba(0,0,0,0.6)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transition = "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)";
        e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
        e.currentTarget.style.boxShadow = `0 0 0 1px ${colors.hoverRing}, 0 20px 60px rgba(0,0,0,0.9), 0 0 30px ${colors.hoverGlow}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transition = "transform 0.5s cubic-bezier(0.22, 0.68, 0.35, 1.0), box-shadow 0.5s cubic-bezier(0.22, 0.68, 0.35, 1.0)";
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 0 0 1px rgba(255,255,255,0.03), 0 8px 24px rgba(0,0,0,0.6)";
      }}
    >
      {/* Left sidebar */}
      <div className={`flex w-44 shrink-0 flex-col justify-between ${colors.bg} p-5 text-white`}>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider opacity-80">{typeLabel}</p>
          <p className="mt-1 text-xl font-bold">{name}</p>
          <div className="mt-2">{icon}</div>
        </div>
        <p className="text-xs opacity-70">{subtitle}</p>
      </div>

      {/* Right content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Version {version}
            </span>
            <span className="text-xs text-muted-foreground">
              {installs.toLocaleString()} installs
            </span>
          </div>
          <h3 className="text-lg font-semibold text-card-foreground mb-2">{name}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>

        <div className="mt-4 flex items-end justify-between">
          {/* Progress bar */}
          <div className="flex-1 mr-4">
            <div className="h-1.5 w-full rounded-full bg-muted">
              <div
                className={`h-1.5 rounded-full ${colors.bg} transition-all`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{pct}% of goal</p>
          </div>

          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80">
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}
