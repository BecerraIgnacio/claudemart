"use client";

import { useState } from "react";
import { ItemCard } from "./ItemCard";
import { ItemDetailModal } from "./ItemDetailModal";
import type { ItemCardProps } from "./ItemCard";
import type { ItemDetailData } from "./ItemDetailModal";

export function ItemGrid({ items }: { items: ItemCardProps[] }) {
  const [selected, setSelected] = useState<ItemDetailData | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <ItemCard key={item.name} {...item} onClick={() => setSelected(item)} />
        ))}
      </div>
      {selected && (
        <ItemDetailModal item={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
