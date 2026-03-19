const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const LS_CONFIG = {
  storeId: process.env.LEMONSQUEEZY_STORE_ID!,
  webhookSecret: process.env.LEMONSQUEEZY_WEBHOOK_SECRET!,
  variants: {
    monthly: process.env.LEMONSQUEEZY_MONTHLY_VARIANT_ID!,
    yearly: process.env.LEMONSQUEEZY_YEARLY_VARIANT_ID!,
  },
  successUrl: `${siteUrl}/billing/success`,
  cancelUrl: `${siteUrl}/pricing`,
} as const

export type PlanInterval = keyof typeof LS_CONFIG.variants
