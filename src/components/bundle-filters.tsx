"use client"

import { useRouter, useSearchParams, usePathname } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { TAG_CATEGORIES } from "@/lib/constants/tags"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, X } from "lucide-react"

export function BundleFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const activeTags = searchParams.get("tags")?.split(",").filter(Boolean) ?? []
  const activeSearch = searchParams.get("q") ?? ""

  const [searchValue, setSearchValue] = useState(activeSearch)
  const debounceRef = useRef<NodeJS.Timeout | null>(null)

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString())
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === "") {
          params.delete(key)
        } else {
          params.set(key, value)
        }
      }
      params.delete("page")
      const qs = params.toString()
      router.push(pathname + (qs ? `?${qs}` : ""), { scroll: false })
    },
    [router, pathname, searchParams]
  )

  useEffect(() => {
    setSearchValue(activeSearch)
  }, [activeSearch])

  const handleSearchChange = (value: string) => {
    setSearchValue(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      updateParams({ q: value || null })
    }, 300)
  }

  const toggleTag = (tag: string) => {
    const next = activeTags.includes(tag)
      ? activeTags.filter((t) => t !== tag)
      : [...activeTags, tag]
    updateParams({ tags: next.length > 0 ? next.join(",") : null })
  }

  const clearAll = () => {
    router.push(pathname, { scroll: false })
    setSearchValue("")
  }

  const hasFilters = activeTags.length > 0 || activeSearch

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search bundles..."
            value={searchValue}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearAll}>
            <X className="h-3.5 w-3.5 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <div className="space-y-2">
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
  )
}
