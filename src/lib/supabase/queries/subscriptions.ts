import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/supabase/types'
import type { PromoCodeRedemption, ProAccess, Subscription } from '@/types/subscription'

type Client = SupabaseClient<Database>

function isActiveUntil(value: string | null) {
  return value === null || new Date(value) > new Date()
}

export async function getUserSubscription(
  client: Client,
  userId: string,
): Promise<Subscription | null> {
  const { data, error } = await client
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw error
  }

  return data
}

export async function getUserPromoRedemption(
  client: Client,
  userId: string,
): Promise<PromoCodeRedemption | null> {
  const { data, error } = await client
    .from('promo_code_redemptions')
    .select('*')
    .eq('user_id', userId)
    .order('redeemed_at', { ascending: false })

  if (error) {
    throw error
  }

  const activeRedemptions = (data ?? []).filter((redemption) =>
    isActiveUntil(redemption.current_period_end)
  )

  if (activeRedemptions.length === 0) {
    return null
  }

  const unlimited = activeRedemptions.find((redemption) => redemption.current_period_end === null)
  if (unlimited) {
    return unlimited as PromoCodeRedemption
  }

  return activeRedemptions
    .slice()
    .sort((left, right) =>
      new Date(right.current_period_end ?? 0).getTime() - new Date(left.current_period_end ?? 0).getTime()
    )[0] as PromoCodeRedemption
}

export async function getUserProAccess(
  client: Client,
  userId: string,
): Promise<ProAccess | null> {
  const [subscription, promoRedemption] = await Promise.all([
    getUserSubscription(client, userId),
    getUserPromoRedemption(client, userId),
  ])

  if (subscription && subscription.status === 'active' && isActiveUntil(subscription.current_period_end)) {
    return {
      source: 'subscription',
      current_period_end: subscription.current_period_end,
      hasBillingPortal: true,
      promoCode: null,
    }
  }

  if (promoRedemption && isActiveUntil(promoRedemption.current_period_end)) {
    return {
      source: 'promo',
      current_period_end: promoRedemption.current_period_end,
      hasBillingPortal: false,
      promoCode: promoRedemption.redeemed_code,
    }
  }

  return null
}

export async function isUserPro(
  client: Client,
  userId: string,
): Promise<boolean> {
  const access = await getUserProAccess(client, userId)
  return Boolean(access)
}
