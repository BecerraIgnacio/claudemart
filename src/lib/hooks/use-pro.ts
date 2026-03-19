'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { getUserProAccess } from '@/lib/supabase/queries/subscriptions'

const PRO_LOAD_TIMEOUT_MS = 10000

export function usePro() {
  const [isPro, setIsPro] = useState(false)
  const [source, setSource] = useState<"subscription" | "promo" | null>(null)
  const [hasBillingPortal, setHasBillingPortal] = useState(false)
  const [promoCode, setPromoCode] = useState<string | null>(null)
  const [currentPeriodEnd, setCurrentPeriodEnd] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    const timeoutId = setTimeout(() => {
      if (!active) return
      setError(`PRO lookup timed out after ${PRO_LOAD_TIMEOUT_MS}ms`)
      setLoading(false)
    }, PRO_LOAD_TIMEOUT_MS)

    async function check() {
      try {
        setError(null)
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!active) return

        if (!user) {
          setLoading(false)
          return
        }

        const access = await getUserProAccess(supabase, user.id)

        if (!active) return

        if (access) {
          setIsPro(true)
          setSource(access.source)
          setHasBillingPortal(access.hasBillingPortal)
          setPromoCode(access.promoCode)
          setCurrentPeriodEnd(access.current_period_end)
        }
      } catch (error) {
        if (!active) return
        setError(error instanceof Error ? error.message : 'Failed to load PRO status')
      } finally {
        if (!active) return
        clearTimeout(timeoutId)
        setLoading(false)
      }
    }

    check()

    return () => {
      active = false
      clearTimeout(timeoutId)
    }
  }, [])

  return { isPro, source, hasBillingPortal, promoCode, currentPeriodEnd, loading, error }
}
