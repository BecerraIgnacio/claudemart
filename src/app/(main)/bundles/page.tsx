import type { Metadata } from "next"
import Link from "next/link"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { getBundles } from "@/lib/supabase/queries/bundles"
import { BundleCard } from "@/components/bundle-card"
import { EmptyState } from "@/components/ui/empty-state"
import { Button } from "@/components/ui/button"
import { Package, ChevronLeft, ChevronRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Bundles | Claudemart",
  description: "Browse curated bundles of agents, skills, plugins, and packs for Claude Code",
}

const BUNDLES_PER_PAGE = 20

export default async function BundlesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  const page = typeof params.page === "string" ? Math.max(1, parseInt(params.page, 10) || 1) : 1

  const supabase = await createServerSupabaseClient()
  const { bundles, total } = await getBundles(supabase, { page, limit: BUNDLES_PER_PAGE })

  const totalPages = Math.ceil(total / BUNDLES_PER_PAGE)

  function paginationHref(p: number) {
    const ps = new URLSearchParams()
    if (p > 1) ps.set("page", String(p))
    const qs = ps.toString()
    return `/bundles${qs ? `?${qs}` : ""}`
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-3xl font-bold mb-6">Bundles</h1>

      {bundles.length > 0 ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bundles.map((bundle) => (
              <BundleCard key={bundle.id} bundle={bundle} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              {page > 1 ? (
                <Link href={paginationHref(page - 1)}>
                  <Button variant="outline" size="sm">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Previous
                  </Button>
                </Link>
              ) : (
                <Button variant="outline" size="sm" disabled>
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
              )}
              <span className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </span>
              {page < totalPages ? (
                <Link href={paginationHref(page + 1)}>
                  <Button variant="outline" size="sm">
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              ) : (
                <Button variant="outline" size="sm" disabled>
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              )}
            </div>
          )}
        </>
      ) : (
        <EmptyState
          icon={Package}
          title="No bundles yet"
          description="Bundles are curated collections of items. Check back soon!"
        />
      )}
    </div>
  )
}
