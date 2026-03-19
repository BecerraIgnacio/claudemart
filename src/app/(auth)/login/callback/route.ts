import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/'

  if (!code) {
    return NextResponse.redirect(`${origin}${next}`)
  }

  const cookieStore = await cookies()
  const redirectUrl = `${origin}${next}`
  const response = NextResponse.redirect(redirectUrl)

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)
  if (exchangeError) {
    console.error('Auth exchange error:', exchangeError)
    return NextResponse.redirect(`${origin}${next}`)
  }
  console.log('Auth exchange successful, cookies on response:', response.cookies.getAll().map(c => c.name))

  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (authUser) {
    const meta = authUser.user_metadata
    const { error: upsertError } = await supabase.from('users').upsert(
      {
        id: authUser.id,
        github_id: meta.provider_id ?? meta.sub,
        username: meta.user_name ?? meta.preferred_username,
        display_name: meta.full_name ?? meta.name ?? meta.user_name,
        avatar_url: meta.avatar_url,
        github_url: `https://github.com/${meta.user_name ?? meta.preferred_username}`,
      },
      { onConflict: 'id' }
    )
    if (upsertError) console.error('User upsert error:', upsertError)
    else console.log('User upserted:', authUser.id)
  }

  return response
}
