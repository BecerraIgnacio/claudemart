'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { buildLoginPath } from '@/lib/auth/paths'

export function AuthButton() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function handleSignIn() {
    const query = searchParams.toString()
    const next = `${pathname}${query ? `?${query}` : ''}`
    window.location.assign(buildLoginPath(next))
  }

  return (
    <button
      onClick={handleSignIn}
      className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80 transition-colors"
    >
      Sign in
    </button>
  )
}
