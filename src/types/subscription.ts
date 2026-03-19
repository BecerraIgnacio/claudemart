export type Subscription = {
  id: string
  user_id: string
  ls_customer_id: string
  ls_subscription_id: string
  status: string
  current_period_end: string
  created_at: string
  updated_at: string
}

export type PromoCodeRedemption = {
  id: string
  user_id: string
  promo_code_id: string
  redeemed_code: string
  access_type: "unlimited" | "days"
  current_period_end: string | null
  redeemed_at: string
  created_at: string
}

export type ProAccess = {
  source: "subscription" | "promo"
  current_period_end: string | null
  hasBillingPortal: boolean
  promoCode: string | null
}
