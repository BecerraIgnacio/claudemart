import { createServerClient } from '@supabase/ssr'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { buildLoginPath, sanitizeNextPath } from '@/lib/auth/paths'
import { buildProfileFromAuthUser } from '@/lib/auth/profile-payload'
import { createServiceSupabaseClient } from '@/lib/supabase/service'

function buildLoginRedirect(origin: string, nextPath: string, error?: string) {
  const loginUrl = new URL(buildLoginPath(nextPath), origin)

  if (error) {
    loginUrl.searchParams.set('error', error)
  }

  return NextResponse.redirect(loginUrl)
}

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const origin = requestUrl.origin
  const code = requestUrl.searchParams.get('code')
  const nextPath = sanitizeNextPath(requestUrl.searchParams.get('next'))
  const providerError =
    requestUrl.searchParams.get('error_description') ??
    requestUrl.searchParams.get('error')

  if (providerError) {
    return buildLoginRedirect(origin, nextPath, providerError)
  }

  if (!code) {
    return buildLoginRedirect(origin, nextPath)
  }

  const redirectResponse = NextResponse.redirect(new URL(nextPath, origin))
  const requestCookies = new Map(
    request.cookies.getAll().map(({ name, value }) => [name, { name, value }])
  )

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return Array.from(requestCookies.values())
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            requestCookies.set(name, { name, value })
            redirectResponse.cookies.set(name, value, options)
          })
        },
      },
    }
  )

  const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)

  if (exchangeError) {
    console.error('Auth exchange error:', exchangeError)
    return buildLoginRedirect(
      origin,
      nextPath,
      'Could not sign in with GitHub. Please try again.'
    )
  }

  const {
    data: { user: authUser },
    error: authUserError,
  } = await supabase.auth.getUser()

  if (authUserError || !authUser) {
    console.error('Auth verification error:', authUserError)
    return buildLoginRedirect(
      origin,
      nextPath,
      'Could not verify your session. Please try again.'
    )
  }

  try {
    const service = createServiceSupabaseClient()
    const profile = buildProfileFromAuthUser(authUser)
    const { error: profileError } = await service
      .from('users')
      .upsert(profile, { onConflict: 'id' })

    if (profileError) {
      console.error('Profile bootstrap error:', profileError)
    }
  } catch (profileError) {
    console.error('Profile bootstrap error:', profileError)
  }

  return redirectResponse
}
