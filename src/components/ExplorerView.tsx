"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { Plugin, Category } from "@/types/catalog";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import PluginGrid from "./PluginGrid";

interface ExplorerViewProps {
  plugins: Plugin[];
  categories: Category[];
}

export default function ExplorerView({
  plugins,
  categories,
}: ExplorerViewProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get("category") ?? null
  );

  const updateURL = useCallback(
    (q: string, category: string | null) => {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      if (category) params.set("category", category);
      const qs = params.toString();
      router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router, pathname]
  );

  // Sync URL when filters change
  useEffect(() => {
    const timeout = setTimeout(() => updateURL(search, selectedCategory), 300);
    return () => clearTimeout(timeout);
  }, [search, selectedCategory, updateURL]);

  const filtered = useMemo(() => {
    let result = plugins;

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    return result;
  }, [plugins, search, selectedCategory]);

  return (
    <div className="space-y-6">
      <SearchBar value={search} onChange={setSearch} />
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onChange={setSelectedCategory}
      />
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400" role="status" aria-live="polite">
          {filtered.length} plugin{filtered.length !== 1 && "s"}
        </p>
      </div>
      <PluginGrid plugins={filtered} />
    </div>
  );
}
