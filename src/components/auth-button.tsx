'use client'

import { createClient } from '@/lib/supabase/client'

export function AuthButton() {
  function handleSignIn() {
    const supabase = createClient()
    supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: `${window.location.origin}/login/callback`,
      },
    })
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
