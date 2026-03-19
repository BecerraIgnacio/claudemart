import { LoginCallbackClient } from '@/components/auth/login-callback-client'
import { sanitizeNextPath } from '@/lib/auth/paths'

type Props = {
  searchParams: Promise<{
    next?: string
    error?: string
    error_description?: string
  }>
}

export default async function LoginCallbackPage({ searchParams }: Props) {
  const { next, error, error_description } = await searchParams
  const initialError = error_description ?? error ?? null

  return (
    <LoginCallbackClient
      nextPath={sanitizeNextPath(next)}
      initialError={initialError}
    />
  )
}
