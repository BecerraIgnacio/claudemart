'use client'

import { createContext, useContext, useCallback, useSyncExternalStore } from 'react'
import type { ItemType } from '@/types'

export type StackItem = {
  id: string
  name: string
  slug: string
  type: ItemType
  install_command: string
}

type StackContextValue = {
  items: StackItem[]
  addItem: (item: StackItem) => void
  removeItem: (id: string) => void
  clearStack: () => void
  isInStack: (id: string) => boolean
  combinedCommand: string
}

const STORAGE_KEY = 'claudemart-stack'

function getStackFromStorage(): StackItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function setStackToStorage(items: StackItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  window.dispatchEvent(new Event('stack-updated'))
}

function subscribe(callback: () => void) {
  window.addEventListener('stack-updated', callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener('stack-updated', callback)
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

export const StackContext = createContext<StackContextValue | null>(null)

export function useStackStore() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const items: StackItem[] = JSON.parse(raw)

  const addItem = useCallback((item: StackItem) => {
    const current = getStackFromStorage()
    if (current.some((i) => i.id === item.id)) return
    setStackToStorage([...current, item])
  }, [])

  const removeItem = useCallback((id: string) => {
    const current = getStackFromStorage()
    setStackToStorage(current.filter((i) => i.id !== id))
  }, [])

  const clearStack = useCallback(() => {
    setStackToStorage([])
  }, [])

  const isInStack = useCallback(
    (id: string) => items.some((i) => i.id === id),
    [items],
  )

  const combinedCommand = items
    .map((i) => i.install_command)
    .join(' && \\\n')

  return { items, addItem, removeItem, clearStack, isInStack, combinedCommand }
}

export function useStack() {
  const ctx = useContext(StackContext)
  if (!ctx) throw new Error('useStack must be used within a StackProvider')
  return ctx
}
