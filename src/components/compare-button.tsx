"use client"

import { GitCompareArrows } from "lucide-react"
import { useCompare } from "@/lib/hooks/use-compare"

export function CompareButton({ slug }: { slug: string }) {
  const { toggleCompare, isComparing } = useCompare()
  const active = isComparing(slug)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleCompare(slug)
  }

  return (
    <div className="relative group/compare">
      <button
        onClick={handleClick}
        className={`rounded-lg p-1.5 transition-all border ${
          active
            ? "bg-blue-500/20 text-blue-400 border-blue-500/30 shadow-[0_0_8px_rgba(59,130,246,0.3)]"
            : "text-muted-foreground/60 border-white/[0.06] hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/10"
        }`}
      >
        <GitCompareArrows className="h-3.5 w-3.5" />
      </button>
      <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-white/10 backdrop-blur-sm px-2 py-1 text-[10px] font-medium text-foreground opacity-0 transition-opacity group-hover/compare:opacity-100 border border-white/[0.08]">
        {active ? "Remove" : "Compare"}
      </span>
    </div>
  )
}
