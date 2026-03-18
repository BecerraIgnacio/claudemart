import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import type { ItemType } from "@/components/ui/badge"
import type { DashboardItem } from "@/lib/supabase/queries/dashboard"

export function DashboardItemsTable({ items }: { items: DashboardItem[] }) {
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
              <span className="ml-auto">{new Date(item.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
