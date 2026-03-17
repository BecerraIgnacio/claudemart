"use client"

import { CopyButton } from "@/components/ui/copy-button"

export function InstallCommand({ command }: { command: string }) {
  return (
    <div
      className="flex items-center justify-between rounded-xl px-4 py-3"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <code className="text-sm text-card-foreground">{command}</code>
      <CopyButton value={command} />
    </div>
  )
}
