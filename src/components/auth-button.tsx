'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { startGitHubSignIn } from '@/lib/auth/start-github-sign-in'

export function AuthButton() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  async function handleSignIn() {
    const query = searchParams.toString()
    const next = `${pathname}${query ? `?${query}` : ''}`
    await startGitHubSignIn(next)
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
