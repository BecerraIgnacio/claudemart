"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import type { TimelinePoint } from "@/lib/supabase/queries/timeline"

const CHART_HEIGHT = 240
const BAR_GAP = 4

function formatPeriod(dateStr: string, granularity: string): string {
  const date = new Date(dateStr)
  switch (granularity) {
    case "day":
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    case "month":
      return date.toLocaleDateString("en-US", { month: "short", year: "2-digit" })
    case "week":
    default:
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }
}

export function TimelineChart({
  data,
  granularity,
}: {
  data: TimelinePoint[]
  granularity: string
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const maxCount = Math.max(...data.map((d) => d.item_count), 1)
  const barCount = data.length || 1

  function setGranularity(g: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.set("g", g)
    router.push(`/timeline?${params.toString()}`, { scroll: false })
  }

  return (
    <div>
      {/* Granularity toggle */}
      <div className="flex items-center gap-2 mb-6">
        {(["day", "week", "month"] as const).map((g) => (
          <button
            key={g}
            onClick={() => setGranularity(g)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              granularity === g
                ? "bg-orange-500/10 text-orange-400"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {g.charAt(0).toUpperCase() + g.slice(1)}
          </button>
        ))}
      </div>

      {data.length === 0 ? (
        <div className="flex items-center justify-center h-60 text-muted-foreground text-sm">
          No data yet. Items will appear here once published.
        </div>
      ) : (
        <div className="relative">
          <svg
            viewBox={`0 0 ${barCount * 48 + BAR_GAP * (barCount - 1)} ${CHART_HEIGHT + 40}`}
            className="w-full h-auto"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0.3" />
              </linearGradient>
              <filter id="barGlow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feFlood floodColor="#f97316" floodOpacity="0.3" />
                <feComposite in2="blur" operator="in" />
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {data.map((point, i) => {
              const barWidth = 40
              const x = i * (barWidth + BAR_GAP + 8)
              const barHeight = Math.max((point.item_count / maxCount) * (CHART_HEIGHT - 20), 4)
              const y = CHART_HEIGHT - barHeight
              const isHovered = hoveredIndex === i

              return (
                <g
                  key={point.period}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="cursor-pointer"
                >
                  {/* Bar */}
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    rx={4}
                    fill="url(#barGradient)"
                    filter={isHovered ? "url(#barGlow)" : undefined}
                    opacity={isHovered ? 1 : 0.8}
                    className="transition-opacity"
                  />

                  {/* Label */}
                  <text
                    x={x + barWidth / 2}
                    y={CHART_HEIGHT + 16}
                    textAnchor="middle"
                    className="fill-muted-foreground"
                    fontSize={10}
                    fontFamily="Space Mono, monospace"
                  >
                    {formatPeriod(point.period, granularity)}
                  </text>

                  {/* Tooltip */}
                  {isHovered && (
                    <>
                      <rect
                        x={x + barWidth / 2 - 30}
                        y={y - 28}
                        width={60}
                        height={22}
                        rx={6}
                        fill="#1a1a1e"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth={1}
                      />
                      <text
                        x={x + barWidth / 2}
                        y={y - 13}
                        textAnchor="middle"
                        className="fill-orange-400"
                        fontSize={11}
                        fontWeight="bold"
                        fontFamily="Space Mono, monospace"
                      >
                        {point.item_count} {point.item_count === 1 ? "item" : "items"}
                      </text>
                    </>
                  )}
                </g>
              )
            })}
          </svg>
        </div>
      )}
    </div>
  )
}
