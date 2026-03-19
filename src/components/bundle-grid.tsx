import { BundleCard } from "./bundle-card"
import type { BundleListItem } from "@/lib/supabase/queries/bundles"

export function BundleGrid({ bundles }: { bundles: BundleListItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {bundles.map((bundle) => (
        <BundleCard key={bundle.id} bundle={bundle} />
      ))}
    </div>
  )
}
