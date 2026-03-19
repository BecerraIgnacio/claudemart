import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createCheckout } from '@lemonsqueezy/lemonsqueezy.js'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { initLemonSqueezy } from '@/lib/lemonsqueezy/client'
import { LS_CONFIG } from '@/lib/lemonsqueezy/config'
import type { PlanInterval } from '@/lib/lemonsqueezy/config'
import { getUserSubscription } from '@/lib/supabase/queries/subscriptions'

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
  const variantId = LS_CONFIG.variants[interval]

  initLemonSqueezy()

  try {
    const { data, error } = await createCheckout(LS_CONFIG.storeId, variantId, {
      checkoutData: {
        email: user.email ?? undefined,
        custom: {
          user_id: user.id,
        },
        trialLengthDays: 7,
      },
      productOptions: {
        redirectUrl: LS_CONFIG.successUrl,
      },
    })

    if (error) {
      return NextResponse.json({ error: 'Failed to create checkout' }, { status: 500 })
    }

    return NextResponse.json({ url: data?.data.attributes.url })
  } catch {
    return NextResponse.json({ error: 'Failed to create checkout' }, { status: 500 })
  }
}
