import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { npFetch } from '@/lib/nowpayments/client'
import { NP_CONFIG } from '@/lib/nowpayments/config'
import type { PlanInterval } from '@/lib/nowpayments/config'
import { getUserSubscription } from '@/lib/supabase/queries/subscriptions'

type SubscriptionResponse = {
  id: string
  invoice_url: string
}

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const existing = await getUserSubscription(supabase, user.id)
  if (existing?.status === 'active') {
    return NextResponse.json({ error: 'Already subscribed' }, { status: 400 })
  }

  const body = await request.json() as { plan?: string }
  const interval: PlanInterval = body.plan === 'yearly' ? 'yearly' : 'monthly'
  const plan = NP_CONFIG.plans[interval]

  try {
    const sub = await npFetch<SubscriptionResponse>('/v1/subscription', {
      method: 'POST',
      body: JSON.stringify({
        subscription_plan_id: Number(plan.id),
        email: user.email,
        order_id: user.id,
        success_url: NP_CONFIG.successUrl,
        cancel_url: NP_CONFIG.cancelUrl,
        partially_paid_url: NP_CONFIG.partiallyPaidUrl,
      }),
    })

    return NextResponse.json({ url: sub.invoice_url })
  } catch {
    return NextResponse.json({ error: 'Failed to create checkout' }, { status: 500 })
  }
}
