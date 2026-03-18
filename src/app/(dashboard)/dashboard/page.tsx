import Link from "next/link"
import { Package } from "lucide-react"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { getDashboardData } from "@/lib/supabase/queries/dashboard"
import { DashboardStats } from "@/components/dashboard-stats"
import { DashboardItemsTable } from "@/components/dashboard-items-table"
import { EmptyState } from "@/components/ui/empty-state"

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user: authUser } } = await supabase.auth.getUser()

  if (!authUser) return null

  const dashboard = await getDashboardData(supabase, authUser.id)

  if (dashboard.totalItems === 0) {
    return (
      <main className="mx-auto max-w-6xl px-6 py-12">
        <EmptyState
          icon={Package}
          title="No extensions published yet"
          description="Share your first agent, skill, plugin, or pack with the community."
          action={
            <Link
              href="/publish"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-500 transition-colors"
            >
              Publish your first extension
            </Link>
          }
        />
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 space-y-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <DashboardStats
        totalItems={dashboard.totalItems}
        totalInstalls={dashboard.totalInstalls}
        totalVotes={dashboard.totalVotes}
      />
      <DashboardItemsTable items={dashboard.items} />
    </main>
  )
}
