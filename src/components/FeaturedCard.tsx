"use client";

import type { ReactNode } from "react";
import type { ItemType } from "@/types";
import Link from "next/link";

export interface FeaturedCardProps {
  slug: string;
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

const typeColors: Record<ItemType, { text: string }> = {
  agent: { text: "text-orange-400" },
  skill: { text: "text-blue-400" },
  plugin: { text: "text-purple-400" },
  pack: { text: "text-green-400" },
};

export function FeaturedCard({
  slug,
  name,
  type,
  typeLabel,
  description,
  installs,
  icon,
}: FeaturedCardProps) {
  const colors = typeColors[type];

  return (
    <Link href={`/item/${slug}`} className="h-64 bg-surface-container-high rounded-xl p-6 sm:p-8 relative overflow-hidden group hover:bg-surface-bright transition-all cursor-pointer border border-white/5 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 flex flex-col justify-between block">
      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform pointer-events-none">
        <div className={`scale-[3.0] opacity-50 ${colors.text}`}>{icon}</div>
      </div>
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <div className={`mb-4 ${colors.text}`}>
             {icon}
          </div>
          <h3 className="text-xl sm:text-2xl font-headline font-bold text-white mb-2 group-hover:text-primary transition-colors">{name}</h3>
          <p className="text-on-surface-variant text-xs sm:text-sm max-w-[240px] line-clamp-2">{description}</p>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <span className={`text-[10px] sm:text-xs font-mono flex items-center gap-2 ${colors.text} uppercase`}>
            {typeLabel}
          </span>
          <span className="text-[10px] font-mono text-on-surface-variant bg-surface-container px-2 py-1 rounded">
             {installs.toLocaleString()} INSTALLS
          </span>
        </div>
      </div>
    </Link>
  );
}
