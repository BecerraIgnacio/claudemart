'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { AlertCircle, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { buildLoginPath } from '@/lib/auth/paths'

const CALLBACK_TIMEOUT_MS = 10000

export function LoginCallbackClient({
  nextPath,
  initialError = null,
}: {
  nextPath: string
  initialError?: string | null
}) {
  const [status, setStatus] = useState('Finishing sign-in...')
  const [error, setError] = useState<string | null>(initialError)
  const retryPath = useMemo(() => buildLoginPath(nextPath), [nextPath])
  const completedRef = useRef(false)

  useEffect(() => {
    if (initialError) {
      return
    }

    let active = true
    const supabase = createClient()

    const finishLogin = async (session: Session) => {
      if (!active || completedRef.current) {
        return
      }

      completedRef.current = true
      setStatus('Saving your session...')

      const response = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_token: session.access_token,
          refresh_token: session.refresh_token,
        }),
      })

      const payload = await response.json().catch(() => ({}))
      if (!active) {
        return
      }

      if (!response.ok) {
        completedRef.current = false
        setError(
          typeof payload?.error === 'string'
            ? payload.error
            : 'Could not save your login session.'
        )
        return
      }

      window.location.replace(nextPath)
    }

    const checkSession = async () => {
      const { data: { session }, error } = await supabase.auth.getSession()

      if (!active) {
        return
      }

      if (error) {
        setError(error.message)
        return
      }

      if (session?.user) {
        await finishLogin(session)
      }
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'TOKEN_REFRESHED') && session?.user) {
        void finishLogin(session)
      }
    })

    void checkSession()

    const timeoutId = window.setTimeout(() => {
      if (!active || completedRef.current) {
        return
      }

      setError('Sign-in timed out before the session was created. Please try again.')
    }, CALLBACK_TIMEOUT_MS)

    return () => {
      active = false
      window.clearTimeout(timeoutId)
      subscription.unsubscribe()
    }
  }, [initialError, nextPath])

  return (
    <main className="mx-auto flex min-h-[calc(100vh-140px)] max-w-xl items-center justify-center px-4 py-12">
      <div className="w-full rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,#111216_0%,#09090b_100%)] p-8 text-center text-white shadow-[0_24px_90px_rgba(0,0,0,0.35)]">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-300">
          {error ? <AlertCircle className="h-6 w-6" /> : <Loader2 className="h-6 w-6 animate-spin" />}
        </div>

        <h1 className="text-2xl font-bold">{error ? 'Sign-in failed' : 'Completing sign-in'}</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {error ?? status}
        </p>

        <a
          href={retryPath}
          className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10"
        >
          Try again
        </a>
      </div>
    </main>
  )
}
