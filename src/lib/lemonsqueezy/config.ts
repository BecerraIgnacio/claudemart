export type PlanInterval = 'monthly' | 'yearly'

type LemonSqueezyConfig = {
  storeId: string
  webhookSecret: string
  variants: Record<PlanInterval, string>
  successUrl: string
  cancelUrl: string
}

const DEFAULT_SITE_URL = 'http://localhost:3000'

function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL
}

export function getMissingLemonSqueezyEnv() {
  const requiredEnv = [
    'LEMONSQUEEZY_API_KEY',
    'LEMONSQUEEZY_STORE_ID',
    'LEMONSQUEEZY_WEBHOOK_SECRET',
    'LEMONSQUEEZY_MONTHLY_VARIANT_ID',
    'LEMONSQUEEZY_YEARLY_VARIANT_ID',
  ] as const

  return requiredEnv.filter((key) => !process.env[key])
}

export function getLemonSqueezyConfig(): LemonSqueezyConfig {
  const missing = getMissingLemonSqueezyEnv()

  if (missing.length > 0) {
    throw new Error(`Missing Lemon Squeezy env: ${missing.join(', ')}`)
  }

  const siteUrl = getSiteUrl()

  return {
    storeId: process.env.LEMONSQUEEZY_STORE_ID!,
    webhookSecret: process.env.LEMONSQUEEZY_WEBHOOK_SECRET!,
    variants: {
      monthly: process.env.LEMONSQUEEZY_MONTHLY_VARIANT_ID!,
      yearly: process.env.LEMONSQUEEZY_YEARLY_VARIANT_ID!,
    },
    successUrl: `${siteUrl}/billing/success`,
    cancelUrl: `${siteUrl}/pricing`,
  }
}
