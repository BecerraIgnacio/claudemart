import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createCheckout } from '@lemonsqueezy/lemonsqueezy.js'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { initLemonSqueezy } from '@/lib/lemonsqueezy/client'
import { getLemonSqueezyConfig } from '@/lib/lemonsqueezy/config'
import { resolveVariantId } from '@/lib/lemonsqueezy/resolve-variant'
import type { PlanInterval } from '@/lib/lemonsqueezy/config'
import { getUserProAccess } from '@/lib/supabase/queries/subscriptions'

function withTimeout<T>(promise: Promise<T>, ms: number, label: string) {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms)
    ),
  ])
}

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await withTimeout(
    supabase.auth.getUser(),
    8000,
    'Supabase auth lookup'
  )

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const existing = await withTimeout(
    getUserProAccess(supabase, user.id),
    8000,
    'PRO access lookup'
  )
  if (existing) {
    return NextResponse.json({ error: 'You already have active PRO access.' }, { status: 400 })
  }

  const body = await request.json() as { plan?: string }
  const interval: PlanInterval = body.plan === 'yearly' ? 'yearly' : 'monthly'
  const config = getLemonSqueezyConfig()

  initLemonSqueezy()

  try {
    const variantId = await withTimeout(
      resolveVariantId(config.variants[interval]),
      10000,
      'Lemon Squeezy variant resolution'
    )

    const { data, error } = await withTimeout(
      createCheckout(config.storeId, variantId, {
        checkoutData: {
          email: user.email ?? undefined,
          custom: {
            user_id: user.id,
          },
        },
        productOptions: {
          redirectUrl: config.successUrl,
        },
      }),
      10000,
      'Lemon Squeezy checkout creation'
    )

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    const url = data?.data.attributes.url
    if (!url) {
      return NextResponse.json({ error: 'Checkout URL was not returned' }, { status: 500 })
    }

    return NextResponse.json({ url })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create checkout'
    console.error('Checkout route error:', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
