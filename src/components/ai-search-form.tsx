"use client"

import { useState, useEffect } from "react"
import { Sparkles, Search, Loader2 } from "lucide-react"
import { AiSearchResults } from "@/components/ai-search-results"
import type { ItemWithAuthor } from "@/types"

type AiResult = {
  bundle_name: string
  reasoning: string
  items: (ItemWithAuthor & { reason: string })[]
  remaining: number
}

export function AiSearchForm() {
  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AiResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [remaining, setRemaining] = useState<number | null>(null)

  useEffect(() => {
    fetch("/api/ai-search/usage")
      .then((res) => res.json())
      .then((data) => setRemaining(data.remaining ?? null))
      .catch(() => {})
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim() || loading) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Something went wrong")
      }

      const data = await res.json()
      setResult(data)
      setRemaining(data.remaining)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const atLimit = remaining !== null && remaining <= 0

  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-4">
        <div
          className="relative rounded-xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="flex items-center gap-3 px-4">
            <Sparkles className="h-5 w-5 shrink-0 text-orange-400" />
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you're building... e.g. 'a Python REST API with testing'"
              className="flex-1 bg-transparent py-4 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none"
              maxLength={500}
              disabled={loading || atLimit}
            />
            <button
              type="submit"
              disabled={!prompt.trim() || loading || atLimit}
              className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              {loading ? "Searching..." : "Find My Stack"}
            </button>
          </div>
        </div>
      </form>

      {remaining !== null && (
        <p className="text-xs text-muted-foreground mb-6">
          {atLimit
            ? "You've reached your daily limit. Try again tomorrow."
            : `${remaining} search${remaining === 1 ? "" : "es"} remaining today`}
        </p>
      )}

      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400 mb-6">
          {error}
        </div>
      )}

      {result && <AiSearchResults result={result} />}
    </div>
  )
}
