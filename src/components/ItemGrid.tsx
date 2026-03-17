import { ItemCard } from "./ItemCard";
import type { ItemWithAuthor } from "@/types";

export function ItemGrid({ items, userVotes }: { items: ItemWithAuthor[]; userVotes?: Map<string, 1 | -1> }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} userVote={userVotes?.get(item.id) ?? null} />
      ))}
    </div>
  );
}
