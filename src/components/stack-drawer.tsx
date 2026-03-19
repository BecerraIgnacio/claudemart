"use client"

import { useState } from "react"
import Link from "next/link"
import { Layers, X, Trash2, Copy, Check, Zap, Code, Puzzle, Package } from "lucide-react"
import { useStack } from "@/lib/hooks/use-stack"
import type { ItemType } from "@/types"

const typeIcons: Record<ItemType, React.ComponentType<{ className?: string }>> = {
  agent: Zap,
  skill: Code,
  plugin: Puzzle,
  pack: Package,
}

export function StackDrawer() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const { items, removeItem, clearStack, combinedCommand } = useStack()

  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(combinedCommand)
    setCopied(true)

    for (const item of items) {
      fetch('/api/installs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ item_id: item.id }),
      }).catch(() => {})
    }

    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      {/* Stack icon button */}
      <button
        onClick={() => setOpen(true)}
        className="relative flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Open stack"
      >
        <Layers className="h-5 w-5" />
        {items.length > 0 && (
          <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
            {items.length}
          </span>
        )}
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pb-4 pt-20 sm:pt-24">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />

          {/* Modal content */}
          <div
            className="relative z-10 flex max-h-[80vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl shadow-2xl transition-transform duration-200 animate-in fade-in-0 slide-in-from-top-4"
            style={{
              background: "linear-gradient(180deg, #131316, #0a0a0c)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.04), 0 24px 80px rgba(0,0,0,0.8)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/10">
                  <Layers className="h-4 w-4 text-orange-400" />
                </div>
                <div>
                  <h2 className="text-base font-bold">My Stack</h2>
                  {items.length > 0 && (
                    <p className="text-xs text-muted-foreground">
                      {items.length} item{items.length !== 1 ? "s" : ""} selected
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Layers className="h-12 w-12 text-muted-foreground/20 mb-4" />
                  <p className="text-muted-foreground text-sm">Your stack is empty</p>
                  <p className="text-xs text-muted-foreground/50 mt-1">
                    Add agents, skills, and plugins to build your stack
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {items.map((item) => {
                    const Icon = typeIcons[item.type]
                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-white/[0.03]"
                        style={{
                          background: "rgba(255,255,255,0.02)",
                          border: "1px solid rgba(255,255,255,0.05)",
                        }}
                      >
                        <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/item/${item.slug}`}
                            className="text-sm font-medium hover:text-orange-400 transition-colors truncate block"
                            onClick={() => setOpen(false)}
                          >
                            {item.name}
                          </Link>
                          <span className="text-xs text-muted-foreground capitalize">{item.type}</span>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Footer with commands + actions */}
            {items.length > 0 && (
              <div className="border-t border-white/[0.06] px-6 py-4 space-y-3">
                <div
                  className="rounded-xl p-3 font-mono text-xs overflow-x-auto"
                  style={{
                    background: "rgba(0,0,0,0.4)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    maxHeight: "100px",
                  }}
                >
                  <pre className="whitespace-pre-wrap break-all text-muted-foreground">{combinedCommand}</pre>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleCopyAll}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-orange-600"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy All Commands
                      </>
                    )}
                  </button>
                  <button
                    onClick={clearStack}
                    className="rounded-xl border border-white/[0.08] px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
