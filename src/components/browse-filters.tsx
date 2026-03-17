"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ITEM_TYPES } from "@/lib/constants/item-types";
import { TAG_CATEGORIES } from "@/lib/constants/tags";
import { SORT_OPTIONS } from "@/lib/constants/sorting";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SimpleSelect } from "@/components/ui/select";
import { Search, X } from "lucide-react";

export function BrowseFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeType = searchParams.get("type") ?? "";
  const activeTags = searchParams.get("tags")?.split(",").filter(Boolean) ?? [];
  const activeSort = searchParams.get("sort") ?? "trending";
  const activeSearch = searchParams.get("q") ?? "";

  const [searchValue, setSearchValue] = useState(activeSearch);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      }
      params.delete("page");
      const qs = params.toString();
      router.push(pathname + (qs ? `?${qs}` : ""), { scroll: false });
    },
    [router, pathname, searchParams]
  );

  useEffect(() => {
    setSearchValue(activeSearch);
  }, [activeSearch]);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      updateParams({ q: value || null });
    }, 300);
  };

  const toggleType = (type: string) => {
    updateParams({ type: activeType === type ? null : type });
  };

  const toggleTag = (tag: string) => {
    const next = activeTags.includes(tag)
      ? activeTags.filter((t) => t !== tag)
      : [...activeTags, tag];
    updateParams({ tags: next.length > 0 ? next.join(",") : null });
  };

  const clearAll = () => {
    router.push(pathname, { scroll: false });
    setSearchValue("");
  };

  const hasFilters = activeType || activeTags.length > 0 || activeSearch || activeSort !== "trending";

  return (
    <div className="space-y-6">
      {/* Search + Sort row */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search items..."
            value={searchValue}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>
        <SimpleSelect
          options={SORT_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
          value={activeSort}
          onValueChange={(value) => updateParams({ sort: value === "trending" ? null : value })}
          placeholder="Sort by"
        />
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearAll}>
            <X className="h-3.5 w-3.5 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Type toggle */}
      <div className="flex items-center gap-2">
        {ITEM_TYPES.map((t) => (
          <Button
            key={t.value}
            variant={activeType === t.value ? "default" : "outline"}
            size="sm"
            onClick={() => toggleType(t.value)}
          >
            {t.label}s
          </Button>
        ))}
      </div>

      {/* Tag filters */}
      <div className="space-y-3">
        {(Object.entries(TAG_CATEGORIES) as [string, readonly string[]][]).map(([category, tags]) => (
          <div key={category} className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider mr-2 w-16 shrink-0">
              {category}
            </span>
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant={activeTags.includes(tag) ? "default" : "tag"}
                className="cursor-pointer"
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </Badge>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
