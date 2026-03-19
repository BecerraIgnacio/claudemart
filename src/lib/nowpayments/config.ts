const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const NP_CONFIG = {
  ipnSecret: process.env.NOWPAYMENTS_IPN_SECRET!,
  plans: {
    monthly: {
      id: process.env.NOWPAYMENTS_MONTHLY_PLAN_ID!,
      price: 9,
      interval: 30,
    },
    yearly: {
      id: process.env.NOWPAYMENTS_YEARLY_PLAN_ID!,
      price: 50,
      interval: 365,
    },
  },
  successUrl: `${siteUrl}/billing/success`,
  failedUrl: `${siteUrl}/billing/failed`,
  partiallyPaidUrl: `${siteUrl}/billing/pending`,
  cancelUrl: `${siteUrl}/pricing`,
} as const

export type PlanInterval = keyof typeof NP_CONFIG.plans
