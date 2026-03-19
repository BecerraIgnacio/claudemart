import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { verifyIpnSignature } from '@/lib/nowpayments/verify'
import { NP_CONFIG } from '@/lib/nowpayments/config'

function getServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  )
}

type IpnPayload = {
  payment_id: number
  payment_status: string
  pay_address: string
  price_amount: number
  price_currency: string
  pay_amount: number
  actually_paid: number
  pay_currency: string
  order_id: string
  order_description?: string
  purchase_id: string
  subscription_id?: string
  created_at: string
  updated_at: string
}

export async function POST(request: Request) {
  const rawBody = await request.text()
  const signature = request.headers.get('x-nowpayments-sig')

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  const payload: IpnPayload = JSON.parse(rawBody)

  const isValid = verifyIpnSignature(
    payload as unknown as Record<string, unknown>,
    signature,
    NP_CONFIG.ipnSecret,
  )

  if (!isValid) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const supabase = getServiceClient()
  // order_id is set to user.id at checkout time
  const userId = payload.order_id
  const status = payload.payment_status

  if (status === 'finished' || status === 'confirmed') {
    // Determine period from plan: yearly plans have interval_day >= 365
    const yearlyPlanId = process.env.NOWPAYMENTS_YEARLY_PLAN_ID
    const isYearly = payload.subscription_id && yearlyPlanId
      ? String(payload.subscription_id) === yearlyPlanId
      : false

    const now = new Date()
    const periodEnd = new Date(now)
    if (isYearly) {
      periodEnd.setFullYear(periodEnd.getFullYear() + 1)
    } else {
      periodEnd.setMonth(periodEnd.getMonth() + 1)
    }

    await supabase.from('subscriptions').upsert({
      user_id: userId,
      np_payment_id: String(payload.payment_id),
      np_subscription_id: payload.subscription_id ?? String(payload.purchase_id),
      status: 'active',
      current_period_end: periodEnd.toISOString(),
    }, { onConflict: 'user_id' })
  } else if (status === 'failed' || status === 'expired' || status === 'refunded') {
    await supabase
      .from('subscriptions')
      .update({
        status: status === 'refunded' ? 'cancelled' : status,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId)
  }

  return NextResponse.json({ received: true })
}
