import { Skeleton } from "@/components/ui/skeleton"

export default function ItemDetailLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {/* Header skeleton */}
      <div className="rounded-2xl border border-border/50 p-8">
        <div className="flex items-start gap-5">
          <Skeleton className="h-16 w-16 rounded-2xl" />
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-3">
              <Skeleton className="h-7 w-48" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <Skeleton className="h-4 w-72" />
            <div className="flex items-center gap-3">
              <Skeleton className="h-6 w-6 rounded-full" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-6 border-b border-border/50 pb-6">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="pt-6" />
      </div>

      {/* Install skeleton */}
      <div className="mt-8">
        <Skeleton className="h-4 w-16 mb-3" />
        <Skeleton className="h-12 w-full rounded-xl" />
      </div>

      {/* Description skeleton */}
      <div className="mt-8">
        <Skeleton className="h-4 w-16 mb-3" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>

      {/* Tags skeleton */}
      <div className="mt-8">
        <Skeleton className="h-4 w-12 mb-3" />
        <div className="flex gap-1.5">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-14 rounded-full" />
        </div>
      </div>
    </div>
  )
}
