import { NextResponse } from 'next/server'
import crypto from 'crypto'
import { createClient } from '@supabase/supabase-js'
import { getLemonSqueezyConfig } from '@/lib/lemonsqueezy/config'

function getServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  )
}

function verifySignature(rawBody: string, signature: string): boolean {
  const { webhookSecret } = getLemonSqueezyConfig()
  const hmac = crypto.createHmac('sha256', webhookSecret)
  const digest = hmac.update(rawBody).digest('hex')
  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signature))
}

export async function POST(request: Request) {
  const rawBody = await request.text()
  const signature = request.headers.get('x-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  if (!verifySignature(rawBody, signature)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const payload = JSON.parse(rawBody)
  const event = payload.meta.event_name as string
  const attrs = payload.data.attributes
  const userId = payload.meta.custom_data?.user_id as string | undefined

  if (!userId) {
    return NextResponse.json({ error: 'Missing user_id' }, { status: 400 })
  }

  const supabase = getServiceClient()

  if (event === 'subscription_created' || event === 'subscription_updated') {
    const status = attrs.status as string // active, past_due, cancelled, expired, etc.
    const currentPeriodEnd = attrs.renews_at ?? attrs.ends_at

    await supabase.from('subscriptions').upsert({
      user_id: userId,
      ls_customer_id: String(attrs.customer_id),
      ls_subscription_id: String(payload.data.id),
      status: status === 'active' || status === 'on_trial' ? 'active' : status,
      current_period_end: currentPeriodEnd,
    }, { onConflict: 'user_id' })
  } else if (event === 'subscription_cancelled' || event === 'subscription_expired') {
    await supabase
      .from('subscriptions')
      .update({
        status: event === 'subscription_expired' ? 'expired' : 'cancelled',
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId)
  }

  return NextResponse.json({ received: true })
}
