import { NextResponse } from 'next/server'
import { z } from 'zod'
import { buildProfileFromAuthUser } from '@/lib/auth/profile-payload'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { createServiceSupabaseClient } from '@/lib/supabase/service'
import { getUserProAccess } from '@/lib/supabase/queries/subscriptions'

const bodySchema = z.object({
  code: z.string().trim().min(1).max(64),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = bodySchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: 'Promo code is required.' }, { status: 400 })
    }

    const supabase = await createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const existingAccess = await getUserProAccess(supabase, user.id)
    if (existingAccess) {
      return NextResponse.json({ error: 'You already have active PRO access.' }, { status: 400 })
    }

    const service = createServiceSupabaseClient()
    const normalizedCode = parsed.data.code.trim().toUpperCase()

    // Ensure the public users row exists before inserting into promo_code_redemptions.
    const profile = buildProfileFromAuthUser(user)
    const { error: profileError } = await service
      .from('users')
      .upsert(profile, { onConflict: 'id' })

    if (profileError) {
      return NextResponse.json(
        { error: profileError.message ?? 'Could not prepare your account for promo redemption.' },
        { status: 500 },
      )
    }

    const { data: promoCode, error: promoCodeError } = await service
      .from('promo_codes')
      .select('id, code, access_type, duration_days, max_redemptions')
      .eq('code', normalizedCode)
      .eq('active', true)
      .maybeSingle()

    if (promoCodeError) {
      return NextResponse.json(
        { error: promoCodeError.message ?? 'Could not load promo code.' },
        { status: 500 },
      )
    }

    if (!promoCode) {
      return NextResponse.json({ error: 'Invalid promo code.' }, { status: 400 })
    }

    const { data: existingRedemption, error: existingRedemptionError } = await service
      .from('promo_code_redemptions')
      .select('id')
      .eq('promo_code_id', promoCode.id)
      .eq('user_id', user.id)
      .maybeSingle()

    if (existingRedemptionError) {
      return NextResponse.json(
        { error: existingRedemptionError.message ?? 'Could not validate promo code usage.' },
        { status: 500 },
      )
    }

    if (existingRedemption) {
      return NextResponse.json({ error: 'You already redeemed this promo code.' }, { status: 400 })
    }

    const { count, error: redemptionCountError } = await service
      .from('promo_code_redemptions')
      .select('id', { count: 'exact', head: true })
      .eq('promo_code_id', promoCode.id)

    if (redemptionCountError) {
      return NextResponse.json(
        { error: redemptionCountError.message ?? 'Could not validate promo code limit.' },
        { status: 500 },
      )
    }

    if ((count ?? 0) >= promoCode.max_redemptions) {
      return NextResponse.json(
        { error: 'This promo code has reached its redemption limit.' },
        { status: 400 },
      )
    }

    const currentPeriodEnd = promoCode.access_type === 'days'
      ? promoCode.duration_days
        ? new Date(Date.now() + promoCode.duration_days * 24 * 60 * 60 * 1000).toISOString()
        : null
      : null

    if (promoCode.access_type === 'days' && !currentPeriodEnd) {
      return NextResponse.json(
        { error: 'Promo code configuration is invalid.' },
        { status: 500 },
      )
    }

    const { data, error } = await service
      .from('promo_code_redemptions')
      .insert({
        promo_code_id: promoCode.id,
        user_id: user.id,
        redeemed_code: promoCode.code,
        access_type: promoCode.access_type,
        current_period_end: currentPeriodEnd,
      })
      .select('redeemed_code, access_type, current_period_end')
      .single()

    if (error || !data) {
      const message = error?.code === '23505'
        ? 'You already redeemed this promo code.'
        : error?.message ?? 'Could not redeem promo code.'

      return NextResponse.json({ error: message }, { status: 400 })
    }

    return NextResponse.json({
      code: data.redeemed_code,
      accessType: data.access_type,
      currentPeriodEnd: data.current_period_end,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
