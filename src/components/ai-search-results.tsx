"use client"

import { Package, Sparkles } from "lucide-react"
import { ItemCard } from "@/components/ItemCard"
import { CopyButton } from "@/components/ui/copy-button"
import type { ItemWithAuthor } from "@/types"

type AiResult = {
  bundle_name: string
  reasoning: string
  items: (ItemWithAuthor & { reason: string })[]
}

export function AiSearchResults({ result }: { result: AiResult }) {
  const combinedCommand = result.items
    .map((item) => item.install_command)
    .join(" && \\\n")

  return (
    <div>
      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
          style={{ background: "rgba(251,146,60,0.1)" }}
        >
          <Package className="h-6 w-6 text-orange-400" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold">{result.bundle_name}</h2>
            <Sparkles className="h-4 w-4 text-orange-400" />
          </div>
          <p className="text-sm text-muted-foreground">{result.reasoning}</p>
        </div>
      </div>

      {/* Install all */}
      <div
        className="group relative rounded-lg p-4 font-mono text-sm mb-8"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <pre className="overflow-x-auto whitespace-pre-wrap break-all pr-10">
          {combinedCommand}
        </pre>
        <CopyButton value={combinedCommand} className="absolute top-3 right-3" />
      </div>

      {/* Recommended items */}
      <div className="space-y-4">
        {result.items.map((item) => (
          <div key={item.id}>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-3 w-3 text-orange-400/60" />
              <span className="text-xs text-muted-foreground italic">{item.reason}</span>
            </div>
            <ItemCard item={item} />
          </div>
        ))}
      </div>
    </div>
  )
}
