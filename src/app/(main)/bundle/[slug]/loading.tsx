import { Skeleton } from "@/components/ui/skeleton"

export default function BundleDetailLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <Skeleton className="h-14 w-14 rounded-full shrink-0" />
        <div className="flex-1">
          <Skeleton className="h-8 w-64 mb-2" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-32 mt-3" />
        </div>
      </div>

      {/* Install section */}
      <Skeleton className="h-4 w-32 mt-8 mb-3" />
      <Skeleton className="h-24 w-full rounded-lg" />

      {/* Items grid */}
      <Skeleton className="h-4 w-16 mt-8 mb-3" />
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-64 rounded-2xl" />
        ))}
      </div>
    </div>
  )
}
