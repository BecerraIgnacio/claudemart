"use client"

import { Layers, Check } from "lucide-react"
import { useStack } from "@/lib/hooks/use-stack"
import type { StackItem } from "@/lib/hooks/use-stack"

export function AddToStackButton({
  item,
  size = "sm",
}: {
  item: StackItem
  size?: "sm" | "md"
}) {
  const { addItem, removeItem, isInStack } = useStack()
  const inStack = isInStack(item.id)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (inStack) {
      removeItem(item.id)
    } else {
      addItem(item)
    }
  }

  if (size === "md") {
    return (
      <button
        onClick={handleClick}
        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
          inStack
            ? "bg-orange-500/10 text-orange-400 border border-orange-500/30"
            : "bg-orange-500 text-white hover:bg-orange-600"
        }`}
      >
        {inStack ? (
          <>
            <Check className="h-4 w-4" />
            In Stack
          </>
        ) : (
          <>
            <Layers className="h-4 w-4" />
            Add to Stack
          </>
        )}
      </button>
    )
  }

  return (
    <span
      onClick={handleClick}
      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
        inStack
          ? "bg-orange-500/10 text-orange-400 border border-orange-500/30 opacity-100"
          : "bg-primary text-primary-foreground hover:bg-primary/80 opacity-0 group-hover:opacity-100"
      }`}
    >
      {inStack ? "✓ Stacked" : "+ Stack"}
    </span>
  )
}
