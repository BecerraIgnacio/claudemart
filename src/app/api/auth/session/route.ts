import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { buildProfileFromAuthUser } from '@/lib/auth/profile-payload'
import { createServiceSupabaseClient } from '@/lib/supabase/service'

type SessionBody = {
  access_token?: string
  refresh_token?: string
}

export async function POST(request: Request) {
  let body: SessionBody

  try {
    body = (await request.json()) as SessionBody
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  if (!body.access_token || !body.refresh_token) {
    return NextResponse.json({ error: 'Missing session tokens' }, { status: 400 })
  }

  const cookieStore = await cookies()
  const cookiesToSet: Array<{ name: string; value: string; options?: Record<string, unknown> }> = []

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(nextCookies) {
          cookiesToSet.push(...nextCookies)
        },
      },
    }
  )

  const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
    access_token: body.access_token,
    refresh_token: body.refresh_token,
  })

  if (sessionError || !sessionData.user) {
    return NextResponse.json(
      { error: sessionError?.message ?? 'Could not persist session' },
      { status: 500 }
    )
  }

  const service = createServiceSupabaseClient()
  const profile = buildProfileFromAuthUser(sessionData.user)
  const { data: userRow, error: profileError } = await service
    .from('users')
    .upsert(profile, { onConflict: 'id' })
    .select('*')
    .single()

  if (profileError) {
    return NextResponse.json({ error: profileError.message }, { status: 500 })
  }

  const response = NextResponse.json({ ok: true, user: userRow })
  for (const { name, value, options } of cookiesToSet) {
    response.cookies.set(name, value, options)
  }

  return response
}
