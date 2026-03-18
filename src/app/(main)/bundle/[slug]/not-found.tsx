import Link from "next/link"
import { Package } from "lucide-react"
import { EmptyState } from "@/components/ui/empty-state"
import { Button } from "@/components/ui/button"

export default function BundleNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <EmptyState
        icon={Package}
        title="Bundle not found"
        description="The bundle you're looking for doesn't exist or has been removed."
        action={
          <Link href="/bundles">
            <Button variant="outline">Browse bundles</Button>
          </Link>
        }
      />
    </div>
  )
}
