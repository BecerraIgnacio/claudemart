'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import type { ItemWithAuthor } from '@/types'

type Props = {
  selectedItemIds: string[]
  onAdd: (item: ItemWithAuthor) => void
}

export function ItemSearchPicker({ selectedItemIds, onAdd }: Props) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<ItemWithAuthor[]>([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null)

  const search = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([])
      setOpen(false)
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`/api/items/search?q=${encodeURIComponent(q)}&limit=10`)
      const data = await res.json()
      setResults(data.items ?? [])
      setOpen(true)
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }, [])

  function handleChange(value: string) {
    setQuery(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => search(value), 300)
  }

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSelect(item: ItemWithAuthor) {
    onAdd(item)
    setQuery('')
    setResults([])
    setOpen(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <Input
        placeholder="Search items to add…"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={() => { if (results.length > 0) setOpen(true) }}
      />
      {loading && (
        <p className="mt-1 text-xs text-muted-foreground">Searching…</p>
      )}
      {open && results.length > 0 && (
        <ul className="absolute z-20 mt-1 w-full rounded-lg border border-border bg-popover shadow-lg max-h-60 overflow-y-auto">
          {results.map((item) => {
            const isSelected = selectedItemIds.includes(item.id)
            return (
              <li key={item.id}>
                <button
                  type="button"
                  disabled={isSelected}
                  onClick={() => handleSelect(item)}
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Badge itemType={item.type} className="text-[10px]">
                    {item.type}
                  </Badge>
                  <span className="truncate font-medium">{item.name}</span>
                  <span className="ml-auto truncate text-xs text-muted-foreground">
                    {item.author.display_name ?? item.author.username}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
      {open && !loading && query.trim() && results.length === 0 && (
        <p className="absolute z-20 mt-1 w-full rounded-lg border border-border bg-popover px-3 py-2 text-sm text-muted-foreground">
          No items found
        </p>
      )}
    </div>
  )
}
