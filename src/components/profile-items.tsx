import { PackageOpen } from "lucide-react"
import type { ItemWithAuthor } from "@/types"
import { ItemGrid } from "@/components/ItemGrid"
import { EmptyState } from "@/components/ui/empty-state"

export function ProfileItems({
  items,
  userVotes,
}: {
  items: ItemWithAuthor[]
  userVotes?: Map<string, 1 | -1>
}) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold mb-6">Published Extensions</h2>
      {items.length > 0 ? (
        <ItemGrid items={items} userVotes={userVotes} />
      ) : (
        <EmptyState
          icon={PackageOpen}
          title="No extensions yet"
          description="This user hasn't published any extensions yet."
        />
      )}
    </section>
  )
}
