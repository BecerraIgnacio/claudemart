import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import {
  buildLoginCallbackUrl,
  buildLoginPath,
  sanitizeNextPath,
} from '@/lib/auth/paths'
import type { Database } from '@/lib/supabase/types'

export async function GET(request: NextRequest) {
  const { origin, searchParams } = new URL(request.url)
  const next = sanitizeNextPath(searchParams.get('next'))

  const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  )

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: buildLoginCallbackUrl(origin, next),
      skipBrowserRedirect: true,
    },
  })

  if (error || !data?.url) {
    console.error('Auth start error:', error)
    const loginUrl = new URL(buildLoginPath(next), origin)
    loginUrl.searchParams.set('error', 'Could not start GitHub sign-in. Please try again.')
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.redirect(data.url)
}
