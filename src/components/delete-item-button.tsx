"use client"

import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"

export function DeleteItemButton({ itemId }: { itemId: string }) {
  const router = useRouter()
  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const blurTimeout = useRef<ReturnType<typeof setTimeout>>(null)

  async function handleDelete() {
    if (blurTimeout.current) clearTimeout(blurTimeout.current)

    if (!confirming) {
      setConfirming(true)
      return
    }

    setDeleting(true)
    try {
      const res = await fetch(`/api/items/${itemId}`, { method: "DELETE" })
      if (!res.ok) {
        const body = await res.json()
        alert(body.error ?? "Failed to delete")
        return
      }
      router.push("/dashboard")
    } finally {
      setDeleting(false)
      setConfirming(false)
    }
  }

  function handleBlur() {
    blurTimeout.current = setTimeout(() => setConfirming(false), 200)
  }

  return (
    <button
      onClick={handleDelete}
      onBlur={handleBlur}
      disabled={deleting}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
        confirming
          ? "bg-red-600 text-white hover:bg-red-500"
          : "text-muted-foreground hover:text-red-400 hover:bg-red-400/10 border border-border"
      } disabled:opacity-50`}
    >
      <Trash2 className="h-4 w-4" />
      {confirming ? "Confirm delete" : "Delete"}
    </button>
  )
}
