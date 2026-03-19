import { createServerClient } from '@supabase/ssr'
import { type NextRequest, NextResponse } from 'next/server'

const AUTH_REFRESH_PREFIXES = ['/api', '/dashboard', '/pricing', '/ai-search', '/compare', '/publish']
const AUTH_REFRESH_EXACT_PATHS = new Set(['/bundle/create'])

export async function updateSession(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const shouldRefresh =
    AUTH_REFRESH_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)) ||
    AUTH_REFRESH_EXACT_PATHS.has(pathname)

  if (!shouldRefresh) {
    return NextResponse.next({ request })
  }

  let response = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          response = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  await supabase.auth.getUser()

  return response
}
