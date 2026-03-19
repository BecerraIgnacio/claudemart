import { NextResponse } from 'next/server'
import { getSubscription } from '@lemonsqueezy/lemonsqueezy.js'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { initLemonSqueezy } from '@/lib/lemonsqueezy/client'
import { getUserSubscription } from '@/lib/supabase/queries/subscriptions'

export async function POST() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const subscription = await getUserSubscription(supabase, user.id)
  if (!subscription) {
    return NextResponse.json({ error: 'No subscription' }, { status: 404 })
  }

  initLemonSqueezy()

  try {
    const { data } = await getSubscription(subscription.ls_subscription_id)
    const portalUrl = data?.data.attributes.urls.customer_portal

    if (!portalUrl) {
      return NextResponse.json({ error: 'Portal unavailable' }, { status: 500 })
    }

    return NextResponse.json({ url: portalUrl })
  } catch {
    return NextResponse.json({ error: 'Failed to get portal' }, { status: 500 })
  }
}
