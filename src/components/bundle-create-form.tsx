'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { InputField } from '@/components/ui/input'
import { TextareaField } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ItemSearchPicker } from '@/components/item-search-picker'
import { TAG_CATEGORIES } from '@/lib/constants/tags'
import { createBundleSchema } from '@/lib/validators/bundle'
import type { ItemWithAuthor } from '@/types'

export function BundleCreateForm() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [items, setItems] = useState<ItemWithAuthor[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function toggleTag(tag: string) {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : prev.length < 5 ? [...prev, tag] : prev
    )
  }

  function handleAddItem(item: ItemWithAuthor) {
    setItems((prev) => [...prev, item])
  }

  function handleRemoveItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  async function handleSubmit() {
    setError('')

    const parsed = createBundleSchema.safeParse({ name, description, tags })
    if (!parsed.success) {
      const first = parsed.error.issues[0]
      setError(`${first.path.join('.')}: ${first.message}`)
      return
    }

    if (items.length === 0) {
      setError('Add at least one item to the bundle.')
      return
    }

    setLoading(true)

    try {
      // 1. Create the bundle
      const res = await fetch('/api/bundles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, tags }),
      })
      const bundle = await res.json()

      if (!res.ok) {
        setError(bundle.error ?? 'Failed to create bundle.')
        return
      }

      // 2. Add items
      for (const item of items) {
        const itemRes = await fetch(`/api/bundles/${bundle.id}/items`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ item_id: item.id }),
        })
        if (!itemRes.ok) {
          const data = await itemRes.json()
          setError(data.error ?? `Failed to add item "${item.name}".`)
          return
        }
      }

      // 3. Redirect
      router.push(`/bundle/${bundle.slug}`)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {error && <p className="text-sm text-destructive">{error}</p>}

      <InputField
        id="name"
        label="Name"
        placeholder="My awesome bundle"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={100}
      />

      <TextareaField
        id="description"
        label="Description"
        placeholder="Describe what this bundle is about (min 10 characters)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={4}
        maxLength={1000}
      />

      <div>
        <label className="mb-1.5 block text-sm font-medium">Tags <span className="text-muted-foreground font-normal">(up to 5)</span></label>
        <div className="space-y-2 mt-2">
          {(Object.entries(TAG_CATEGORIES) as [string, readonly string[]][]).map(([category, categoryTags]) => (
            <div key={category} className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider mr-2 w-16 shrink-0">
                {category}
              </span>
              {categoryTags.map((tag) => (
                <Badge
                  key={tag}
                  variant={tags.includes(tag) ? "default" : "tag"}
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

      <div>
        <label className="mb-1.5 block text-sm font-medium">Items</label>
        <ItemSearchPicker
          selectedItemIds={items.map((i) => i.id)}
          onAdd={handleAddItem}
        />
      </div>

      {items.length > 0 && (
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2"
            >
              <Badge itemType={item.type} className="text-[10px]">
                {item.type}
              </Badge>
              <span className="truncate text-sm font-medium">{item.name}</span>
              <span className="ml-auto text-xs text-muted-foreground">
                {item.author.display_name ?? item.author.username}
              </span>
              <button
                type="button"
                onClick={() => handleRemoveItem(item.id)}
                className="ml-2 text-muted-foreground hover:text-destructive transition-colors"
                aria-label={`Remove ${item.name}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-4">
                  <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Button onClick={handleSubmit} disabled={loading}>
        {loading ? 'Creating…' : 'Create Bundle'}
      </Button>
    </div>
  )
}
