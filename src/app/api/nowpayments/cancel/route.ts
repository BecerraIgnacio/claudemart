import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { getUserSubscription } from '@/lib/supabase/queries/subscriptions'

export async function POST() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const subscription = await getUserSubscription(supabase, user.id)
  if (!subscription || subscription.status !== 'active') {
    return NextResponse.json({ error: 'No active subscription' }, { status: 404 })
  }

  // Mark as cancelled — remains active until current_period_end
  const { error } = await supabase
    .from('subscriptions')
    .update({
      status: 'cancelled',
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', user.id)

  if (error) {
    return NextResponse.json({ error: 'Failed to cancel' }, { status: 500 })
  }

  return NextResponse.json({ cancelled: true })
}
