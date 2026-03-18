import Link from "next/link"
import { UserX } from "lucide-react"
import { EmptyState } from "@/components/ui/empty-state"

export default function ProfileNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <EmptyState
        icon={UserX}
        title="User not found"
        description="The user you're looking for doesn't exist or has been removed."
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
