"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { ItemType } from "@/components/ui/badge"
import type { DashboardItem } from "@/lib/supabase/queries/dashboard"

export function DashboardItemsTable({ items }: { items: DashboardItem[] }) {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const blurTimeout = useRef<ReturnType<typeof setTimeout>>(null)

  async function handleDelete(id: string) {
    if (blurTimeout.current) clearTimeout(blurTimeout.current)

    if (confirmId !== id) {
      setConfirmId(id)
      return
    }

    setDeletingId(id)
    try {
      const res = await fetch(`/api/items/${id}`, { method: "DELETE" })
      if (!res.ok) {
        const body = await res.json()
        alert(body.error ?? "Failed to delete")
        return
      }
      router.refresh()
    } finally {
      setDeletingId(null)
      setConfirmId(null)
    }
  }

  function handleBlur(id: string) {
    blurTimeout.current = setTimeout(() => setConfirmId((c) => (c === id ? null : c)), 200)
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Type</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Installs</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Votes</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Published</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground" />
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                <td className="px-4 py-3">
                  <Link href={`/item/${item.slug}`} className="font-medium text-foreground hover:text-orange-400 transition-colors">
                    {item.name}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <Badge itemType={item.type as ItemType}>{item.type}</Badge>
                </td>
                <td className="px-4 py-3 text-right text-muted-foreground">{item.install_count}</td>
                <td className="px-4 py-3 text-right text-muted-foreground">{item.vote_count}</td>
                <td className="px-4 py-3 text-right text-muted-foreground">
                  {new Date(item.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleDelete(item.id)}
                    onBlur={() => handleBlur(item.id)}
                    disabled={deletingId === item.id}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs transition-colors ${
                      confirmId === item.id
                        ? "bg-red-600 text-white hover:bg-red-500"
                        : "text-muted-foreground hover:text-red-400 hover:bg-red-400/10"
                    } disabled:opacity-50`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {confirmId === item.id ? "Confirm" : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-border p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Link href={`/item/${item.slug}`} className="font-medium text-foreground hover:text-orange-400 transition-colors truncate">
                {item.name}
              </Link>
              <Badge itemType={item.type as ItemType}>{item.type}</Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{item.install_count} installs</span>
              <span>{item.vote_count} votes</span>
              <button
                onClick={() => handleDelete(item.id)}
                onBlur={() => handleBlur(item.id)}
                disabled={deletingId === item.id}
                className={`ml-auto inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs transition-colors ${
                  confirmId === item.id
                    ? "bg-red-600 text-white hover:bg-red-500"
                    : "text-muted-foreground hover:text-red-400 hover:bg-red-400/10"
                } disabled:opacity-50`}
              >
                <Trash2 className="h-3.5 w-3.5" />
                {confirmId === item.id ? "Confirm" : "Delete"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
