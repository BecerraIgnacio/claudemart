import { BundleCard } from "./bundle-card"
import type { Bundle, BundleWithItems } from "@/types"

type BundleGridProps = {
  bundles: (Bundle & { author: BundleWithItems["author"]; item_count: number })[]
}

export function BundleGrid({ bundles }: BundleGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {bundles.map((bundle) => (
        <BundleCard key={bundle.id} bundle={bundle} />
      ))}
    </div>
  )
}
