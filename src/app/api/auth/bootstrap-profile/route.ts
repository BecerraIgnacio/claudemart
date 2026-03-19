import { NextResponse } from 'next/server'
import { buildProfileFromAuthUser } from '@/lib/auth/profile-payload'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { createServiceSupabaseClient } from '@/lib/supabase/service'

export async function POST() {
  const supabase = await createServerSupabaseClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const service = createServiceSupabaseClient()
  const profile = buildProfileFromAuthUser(user)
  const { data, error } = await service
    .from('users')
    .upsert(profile, { onConflict: 'id' })
    .select('*')
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
