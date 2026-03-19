"use client"

import { StackContext, useStackStore } from "@/lib/hooks/use-stack"

export function StackProvider({ children }: { children: React.ReactNode }) {
  const stack = useStackStore()

  return (
    <StackContext.Provider value={stack}>
      {children}
    </StackContext.Provider>
  )
}
