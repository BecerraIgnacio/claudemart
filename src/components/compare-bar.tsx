"use client"

import Link from "next/link"
import { GitCompareArrows, X } from "lucide-react"
import { useCompare } from "@/lib/hooks/use-compare"

export function CompareBar() {
  const { slugs, clearCompare, count } = useCompare()

  if (count === 0) return null

  return (
    <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2">
      <div
        className="flex items-center gap-4 rounded-xl px-5 py-3 shadow-2xl"
        style={{
          background: "linear-gradient(180deg, #1a1a1e, #111113)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 0 40px rgba(0,0,0,0.6)",
        }}
      >
        <GitCompareArrows className="h-5 w-5 text-blue-400" />
        <span className="text-sm text-foreground">
          {count} item{count !== 1 ? "s" : ""} selected
        </span>
        {count >= 2 && (
          <Link
            href={`/compare?items=${slugs.join(",")}`}
            className="rounded-lg bg-blue-500 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-600"
          >
            Compare Now
          </Link>
        )}
        {count < 2 && (
          <span className="text-xs text-muted-foreground">Select at least 2</span>
        )}
        <button
          onClick={clearCompare}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
