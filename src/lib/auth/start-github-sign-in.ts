import { createClient } from '@/lib/supabase/client'
import { buildLoginCallbackUrl } from '@/lib/auth/paths'

export async function startGitHubSignIn(nextPath: string) {
  const supabase = createClient()

  return supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: buildLoginCallbackUrl(window.location.origin, nextPath),
    },
  })
}
