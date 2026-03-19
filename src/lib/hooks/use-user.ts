'use client'

import { useEffect, useState } from 'react'
import type { User as AuthUser } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@/types'

const USER_LOAD_TIMEOUT_MS = 10000

export function useUser() {
  const [user, setUser] = useState<User | null>(null)
  const [authUser, setAuthUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    const supabase = createClient()
    const timeoutId = setTimeout(() => {
      if (!active) return
      setError(`User lookup timed out after ${USER_LOAD_TIMEOUT_MS}ms`)
      setLoading(false)
    }, USER_LOAD_TIMEOUT_MS)

    async function fetchUser() {
      try {
        setError(null)

        const { data: { user: authUser } } = await supabase.auth.getUser()
        if (!active) return

        setAuthUser(authUser ?? null)

        if (authUser) {
          const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', authUser.id)
            .single()

          if (!active) return

          if (error && error.code !== 'PGRST116') {
            setError(`Profile lookup failed: ${error.message}`)
          }

          setUser((data as User | null) ?? null)
        } else {
          setUser(null)
        }
      } catch (error) {
        if (!active) return
        setError(error instanceof Error ? error.message : 'Failed to load user')
      } finally {
        if (!active) return
        clearTimeout(timeoutId)
        setLoading(false)
      }
    }

    fetchUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event) => {
        if (event === 'SIGNED_IN') {
          setLoading(true)
          const { data: { user: authUser } } = await supabase.auth.getUser()
          if (!active) return

          setAuthUser(authUser ?? null)

          if (authUser) {
            const { data, error } = await supabase
              .from('users')
              .select('*')
              .eq('id', authUser.id)
              .single()
            if (!active) return
            setError(error && error.code !== 'PGRST116' ? `Profile lookup failed: ${error.message}` : null)
            setUser((data as User | null) ?? null)
          }
          setLoading(false)
        } else if (event === 'SIGNED_OUT') {
          if (!active) return
          setUser(null)
          setAuthUser(null)
          setError(null)
        }
      }
    )

    return () => {
      active = false
      clearTimeout(timeoutId)
      subscription.unsubscribe()
    }
  }, [])

  return { user, authUser, isAuthenticated: Boolean(authUser), loading, error }
}
