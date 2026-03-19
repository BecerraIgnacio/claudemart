"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Legend,
} from "recharts"
import { Zap, Code, Puzzle, Package, Loader2, Sparkles, Trophy, Target, AlertTriangle } from "lucide-react"
import type { ItemWithAuthor, ItemType } from "@/types"
import { AddToStackButton } from "@/components/add-to-stack-button"

const typeIcons: Record<ItemType, React.ComponentType<{ className?: string }>> = {
  agent: Zap,
  skill: Code,
  plugin: Puzzle,
  pack: Package,
}

const typeColors: Record<ItemType, string> = {
  agent: "#fb923c",
  skill: "#60a5fa",
  plugin: "#c084fc",
  pack: "#4ade80",
}

const CHART_COLORS = ["#fb923c", "#60a5fa", "#c084fc", "#4ade80"]

const SCORE_LABELS: Record<string, string> = {
  ease_of_use: "Ease of Use",
  flexibility: "Flexibility",
  code_quality: "Code Quality",
  automation: "Automation",
  breadth: "Breadth",
}

type ItemScores = {
  ease_of_use: number
  flexibility: number
  code_quality: number
  automation: number
  breadth: number
}

type AiComparison = {
  summary: string
  items: {
    name: string
    best_for: string
    strengths: string[]
    limitations: string[]
    scores: ItemScores
  }[]
  verdict: string
}

function RadarComparisonChart({ data }: { data: AiComparison }) {
  const axes = Object.keys(SCORE_LABELS) as (keyof ItemScores)[]

  const chartData = axes.map((axis) => {
    const point: Record<string, string | number> = { axis: SCORE_LABELS[axis] }
    data.items.forEach((item) => {
      point[item.name] = item.scores[axis]
    })
    return point
  })

  return (
    <div
      className="rounded-xl p-4"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <ResponsiveContainer width="100%" height={320}>
        <RadarChart data={chartData} cx="50%" cy="50%" outerRadius="72%">
          <PolarGrid stroke="rgba(255,255,255,0.08)" />
          <PolarAngleAxis
            dataKey="axis"
            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
          />
          <PolarRadiusAxis
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />
          {data.items.map((item, i) => (
            <Radar
              key={item.name}
              name={item.name}
              dataKey={item.name}
              stroke={CHART_COLORS[i % CHART_COLORS.length]}
              fill={CHART_COLORS[i % CHART_COLORS.length]}
              fillOpacity={0.15}
              strokeWidth={2}
            />
          ))}
          <Legend
            wrapperStyle={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}

function AiComparisonSection({ slugs }: { slugs: string[] }) {
  const [data, setData] = useState<AiComparison | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch("/api/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slugs }),
    })
      .then(async (res) => {
        const payload = await res.json().catch(() => null)
        if (!res.ok) throw new Error(payload?.error ?? "Failed to generate comparison")
        return payload
      })
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [slugs])

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-10">
        <Loader2 className="h-5 w-5 animate-spin text-orange-400" />
        <span className="text-sm text-muted-foreground">Analyzing items...</span>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
        {error || "Could not generate comparison"}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div
        className="rounded-xl p-5"
        style={{
          background: "rgba(251,146,60,0.04)",
          border: "1px solid rgba(251,146,60,0.12)",
        }}
      >
        <div className="flex items-start gap-3">
          <Sparkles className="h-5 w-5 text-orange-400 mt-0.5 shrink-0" />
          <p className="text-sm leading-relaxed text-foreground/90">{data.summary}</p>
        </div>
      </div>

      {/* Radar Chart */}
      {data.items[0]?.scores && <RadarComparisonChart data={data} />}

      {/* Per-item analysis */}
      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${data.items.length}, 1fr)` }}>
        {data.items.map((item, i) => (
          <div
            key={item.name}
            className="rounded-xl p-5 space-y-4"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: `1px solid ${CHART_COLORS[i % CHART_COLORS.length]}20`,
            }}
          >
            <div className="flex items-center gap-2">
              <div
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: CHART_COLORS[i % CHART_COLORS.length] }}
              />
              <h3 className="font-semibold text-sm">{item.name}</h3>
            </div>

            <div className="flex items-start gap-2">
              <Target className="h-3.5 w-3.5 text-blue-400 mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground leading-relaxed">{item.best_for}</p>
            </div>

            <div className="space-y-1.5">
              <p className="text-[10px] font-medium uppercase tracking-wider text-emerald-400/80">Strengths</p>
              {item.strengths.map((s, si) => (
                <div key={si} className="flex items-start gap-2">
                  <Trophy className="h-3 w-3 text-emerald-400 mt-0.5 shrink-0" />
                  <span className="text-xs text-muted-foreground">{s}</span>
                </div>
              ))}
            </div>

            {item.limitations.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[10px] font-medium uppercase tracking-wider text-yellow-400/80">Limitations</p>
                {item.limitations.map((l, li) => (
                  <div key={li} className="flex items-start gap-2">
                    <AlertTriangle className="h-3 w-3 text-yellow-400 mt-0.5 shrink-0" />
                    <span className="text-xs text-muted-foreground">{l}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Verdict */}
      <div
        className="rounded-xl p-4 text-center"
        style={{
          background: "rgba(96,165,250,0.04)",
          border: "1px solid rgba(96,165,250,0.12)",
        }}
      >
        <p className="text-sm font-medium text-blue-400">{data.verdict}</p>
      </div>
    </div>
  )
}

export function CompareTable({ items }: { items: ItemWithAuthor[] }) {
  const slugs = items.map((i) => i.slug)

  return (
    <div className="p-6 space-y-8">
      {/* Item headers */}
      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
        {items.map((item) => {
          const Icon = typeIcons[item.type]
          return (
            <div
              key={item.id}
              className="rounded-xl p-4 text-center space-y-3"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex justify-center">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
                  style={{ color: typeColors[item.type], filter: `drop-shadow(0 0 6px ${typeColors[item.type]}40)` }}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <Link
                href={`/item/${item.slug}`}
                className="text-base font-bold hover:text-orange-400 transition-colors block"
              >
                {item.name}
              </Link>
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                {item.author.avatar_url ? (
                  <Image src={item.author.avatar_url} alt="" width={16} height={16} className="rounded-full" />
                ) : (
                  <div className="h-4 w-4 rounded-full bg-muted-foreground/30" />
                )}
                <span>{item.author.username}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.short_description}</p>
              <div className="flex flex-wrap justify-center gap-1">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <AddToStackButton
                item={{
                  id: item.id,
                  name: item.name,
                  slug: item.slug,
                  type: item.type,
                  install_command: item.install_command,
                }}
                size="md"
              />
            </div>
          )
        })}
      </div>

      {/* AI Comparison */}
      <AiComparisonSection slugs={slugs} />
    </div>
  )
}
