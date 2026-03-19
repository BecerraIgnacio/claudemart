'use client'

import { useEffect, useRef, useState } from 'react'
import type { Session, User as AuthUser } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@/types'
import { buildProfileFromAuthUser } from '@/lib/auth/profile-payload'
import { syncProfileFromAuthUser } from '@/lib/auth/sync-profile'

const PROFILE_LOAD_TIMEOUT_MS = 10000

export function useUser() {
  const [user, setUser] = useState<User | null>(null)
  const [authUser, setAuthUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const profileRequestId = useRef(0)

  useEffect(() => {
    let active = true
    const supabase = createClient()

    async function loadProfile(nextAuthUser: AuthUser) {
      const requestId = ++profileRequestId.current
      const fallbackUser = buildProfileFromAuthUser(nextAuthUser)
      setUser((currentUser) => currentUser?.id === nextAuthUser.id ? currentUser : fallbackUser)

      const timeoutId = setTimeout(() => {
        if (!active || requestId !== profileRequestId.current) return
        setError(`Profile lookup timed out after ${PROFILE_LOAD_TIMEOUT_MS}ms`)
      }, PROFILE_LOAD_TIMEOUT_MS)

      try {
        const { data, error: profileError } = await supabase
          .from('users')
          .select('*')
          .eq('id', nextAuthUser.id)
          .maybeSingle()

        if (!active || requestId !== profileRequestId.current) return

        if (profileError) {
          const synced = await syncProfileFromAuthUser(nextAuthUser)
          if (!active || requestId !== profileRequestId.current) return
          setUser(synced.profile)
          setError(
            synced.error
              ? `Profile lookup failed: ${synced.error}`
              : `Profile lookup failed: ${profileError.message}`
          )
          return
        }

        if (!data) {
          const synced = await syncProfileFromAuthUser(nextAuthUser)
          if (!active || requestId !== profileRequestId.current) return
          setUser(synced.profile)
          setError(synced.error)
          return
        }

        setUser(data as User)
        setError(null)
      } catch (profileLoadError) {
        if (!active || requestId !== profileRequestId.current) return
        setError(
          profileLoadError instanceof Error ? profileLoadError.message : 'Failed to load user'
        )
      } finally {
        clearTimeout(timeoutId)
      }
    }

    function applySession(session: Session | null) {
      if (!active) return

      const nextAuthUser = session?.user ?? null
      setAuthUser(nextAuthUser)
      setLoading(false)

      if (!nextAuthUser) {
        profileRequestId.current += 1
        setUser(null)
        setError(null)
        return
      }

      setError(null)
      void loadProfile(nextAuthUser)
    }

    void supabase.auth
      .getSession()
      .then(({ data: { session } }) => {
        if (!active) return
        applySession(session)
      })
      .catch((sessionError) => {
        if (!active) return
        setError(sessionError instanceof Error ? sessionError.message : 'Failed to load user')
        setLoading(false)
      })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        if (!active) return
        profileRequestId.current += 1
        setUser(null)
        setAuthUser(null)
        setError(null)
        setLoading(false)
        return
      }

      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
        applySession(session)
      }
    })

    return () => {
      active = false
      profileRequestId.current += 1
      subscription.unsubscribe()
    }
  }, [])

  return { user, authUser, isAuthenticated: Boolean(authUser), loading, error }
}
