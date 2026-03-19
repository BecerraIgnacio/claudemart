import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { buildLoginPath, sanitizeNextPath } from '@/lib/auth/paths'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = sanitizeNextPath(searchParams.get('next'))

  if (!code) {
    return NextResponse.redirect(new URL(buildLoginPath(next), origin))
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
    const loginUrl = new URL(buildLoginPath(next), origin)
    loginUrl.searchParams.set('error', 'Could not sign in with GitHub. Please try again.')
    return NextResponse.redirect(loginUrl)
  }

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
  }

  return response
}
