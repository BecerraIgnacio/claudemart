"use client"

import Link from "next/link"
import { useCompare } from "@/lib/hooks/use-compare"

export function CompareBar() {
  const { slugs, clearCompare, count } = useCompare()

  if (count === 0) return null

  return (
    <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2">
      <div
        className="flex items-center gap-4 rounded-xl px-5 py-3 shadow-2xl glass-panel border border-white/10"
      >
        <span className="material-symbols-outlined h-5 w-5 text-primary flex items-center justify-center">compare_arrows</span>
        <span className="text-sm font-mono text-white">
          {count} item{count !== 1 ? "s" : ""} selected
        </span>
        {count >= 2 && (
          <Link
            href={`/compare?items=${slugs.join(",")}`}
            className="rounded-lg bg-primary px-4 py-1.5 text-sm font-bold text-on-primary-fixed transition-colors hover:brightness-110"
          >
            Compare Now
          </Link>
        )}
        {count < 2 && (
          <span className="text-xs text-on-surface-variant font-mono">Select at least 2</span>
        )}
        <button
          onClick={clearCompare}
          className="text-on-surface-variant hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined h-4 w-4 flex items-center justify-center">close</span>
        </button>
      </div>
    </div>
  )
}
