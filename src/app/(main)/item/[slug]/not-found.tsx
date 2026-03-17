import Link from "next/link"
import { PackageX } from "lucide-react"
import { EmptyState } from "@/components/ui/empty-state"

export default function ItemNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <EmptyState
        icon={PackageX}
        title="Item not found"
        description="The item you're looking for doesn't exist or has been removed."
        action={
          <Link
            href="/browse"
            className="inline-flex items-center rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
          >
            Browse all items
          </Link>
        }
      />
    </div>
  )
}
