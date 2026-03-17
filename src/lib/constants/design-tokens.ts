import type { ItemType } from "@/types"

export const typeColors: Record<ItemType, { bg: string; dot: string; hex: string; glow: string; ring: string }> = {
  agent: { bg: "bg-orange-500/10 text-orange-400", dot: "bg-orange-400", hex: "#fb923c", glow: "rgba(251,146,60,0.4)", ring: "rgba(251,146,60,0.2)" },
  skill: { bg: "bg-blue-500/10 text-blue-400", dot: "bg-blue-400", hex: "#60a5fa", glow: "rgba(96,165,250,0.4)", ring: "rgba(96,165,250,0.2)" },
  plugin: { bg: "bg-purple-500/10 text-purple-400", dot: "bg-purple-400", hex: "#c084fc", glow: "rgba(192,132,252,0.4)", ring: "rgba(192,132,252,0.2)" },
  pack: { bg: "bg-green-500/10 text-green-400", dot: "bg-green-400", hex: "#4ade80", glow: "rgba(74,222,128,0.4)", ring: "rgba(74,222,128,0.2)" },
}
