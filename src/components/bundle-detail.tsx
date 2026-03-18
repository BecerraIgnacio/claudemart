"use client"

import Image from "next/image"
import Link from "next/link"
import { Package } from "lucide-react"
import type { BundleWithItems } from "@/types"
import { ItemCard } from "@/components/ItemCard"
import { CopyButton } from "@/components/ui/copy-button"

export function BundleDetail({ bundle }: { bundle: BundleWithItems }) {
  const combinedCommand = bundle.items
    .map((item) => item.install_command)
    .join(" && \\\n")

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-muted"
          style={{ color: "#4ade80", filter: "drop-shadow(0 0 6px rgba(74,222,128,0.4))" }}
        >
          <Package className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{bundle.name}</h1>
          <p className="text-muted-foreground mt-1">{bundle.description}</p>
          <div className="flex items-center gap-2 mt-3">
            {bundle.author.avatar_url ? (
              <Image src={bundle.author.avatar_url} alt="" width={20} height={20} className="rounded-full" />
            ) : (
              <div className="h-5 w-5 rounded-full bg-muted-foreground/30" />
            )}
            <Link
              href={`/profile/${bundle.author.username}`}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {bundle.author.display_name || bundle.author.username}
            </Link>
            <span className="text-xs text-muted-foreground">
              {new Date(bundle.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Install all */}
      {bundle.items.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">
            Install All ({bundle.items.length} items)
          </h2>
          <div
            className="group relative rounded-lg border border-border bg-muted/50 p-4 font-mono text-sm"
          >
            <pre className="overflow-x-auto whitespace-pre-wrap break-all pr-10">
              {combinedCommand}
            </pre>
            <CopyButton
              value={combinedCommand}
              className="absolute top-3 right-3"
            />
          </div>
        </section>
      )}

      {/* Items grid */}
      {bundle.items.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-3">
            Items
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {bundle.items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
