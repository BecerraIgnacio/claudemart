"use client"

import { useRef, useCallback } from "react"
import { CopyButton } from "@/components/ui/copy-button"

export function InstallCommand({ command, itemId }: { command: string; itemId?: string }) {
  const hasFired = useRef(false)

  const handleCopy = useCallback(() => {
    if (!itemId || hasFired.current) return
    hasFired.current = true
    fetch('/api/installs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ item_id: itemId }),
    }).catch(() => {})
  }, [itemId])

  return (
    <div
      className="flex items-center justify-between rounded-xl px-4 py-3"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <code className="text-sm text-card-foreground">{command}</code>
      <CopyButton value={command} onCopy={handleCopy} />
    </div>
  )
}
