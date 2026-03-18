import { Package, Download, ArrowUp } from "lucide-react"

const cardStyle = {
  background: "linear-gradient(180deg, #131316, #0a0a0c)",
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow:
    "0 0 0 1px rgba(249,115,22,0.1), 0 40px 80px rgba(0,0,0,0.9), 0 0 60px rgba(249,115,22,0.05)",
}

const stats = [
  { key: "items", icon: Package, label: "Published" },
  { key: "installs", icon: Download, label: "Installs" },
  { key: "votes", icon: ArrowUp, label: "Votes" },
] as const

export function DashboardStats({
  totalItems,
  totalInstalls,
  totalVotes,
}: {
  totalItems: number
  totalInstalls: number
  totalVotes: number
}) {
  const values = { items: totalItems, installs: totalInstalls, votes: totalVotes }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map(({ key, icon: Icon, label }) => (
        <div
          key={key}
          className="rounded-2xl p-6 flex items-center gap-4"
          style={cardStyle}
        >
          <Icon className="h-6 w-6 text-orange-500 shrink-0" />
          <div>
            <p className="text-2xl font-bold text-card-foreground">
              {values[key]}
            </p>
            <p className="text-sm text-muted-foreground">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
