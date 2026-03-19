import { NextResponse } from 'next/server'
import { z } from 'zod'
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
    const { data, error } = await service
      .rpc('redeem_promo_code', {
        p_user_id: user.id,
        p_code: parsed.data.code.trim().toUpperCase(),
      })
      .single()

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message ?? 'Could not redeem promo code.' },
        { status: 400 },
      )
    }

    return NextResponse.json({
      code: data.code,
      accessType: data.access_type,
      currentPeriodEnd: data.current_period_end,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
