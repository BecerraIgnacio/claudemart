'use client'

import { useCallback, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'claudemart-compare'
const MAX_COMPARE = 4

function getCompareFromStorage(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function setCompareToStorage(slugs: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs))
  window.dispatchEvent(new Event('compare-updated'))
}

function subscribe(callback: () => void) {
  window.addEventListener('compare-updated', callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener('compare-updated', callback)
    window.removeEventListener('storage', callback)
  }
}

function getSnapshot(): string {
  if (typeof window === 'undefined') return '[]'
  return localStorage.getItem(STORAGE_KEY) ?? '[]'
}

function getServerSnapshot(): string {
  return '[]'
}

export function useCompare() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const slugs: string[] = JSON.parse(raw)

  const toggleCompare = useCallback((slug: string) => {
    const current = getCompareFromStorage()
    if (current.includes(slug)) {
      setCompareToStorage(current.filter((s) => s !== slug))
    } else if (current.length < MAX_COMPARE) {
      setCompareToStorage([...current, slug])
    }
  }, [])

  const clearCompare = useCallback(() => {
    setCompareToStorage([])
  }, [])

  const isComparing = useCallback(
    (slug: string) => slugs.includes(slug),
    [slugs],
  )

  return { slugs, toggleCompare, clearCompare, isComparing, count: slugs.length }
}
