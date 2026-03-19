import { LoginPageClient } from '@/components/auth/login-page-client'
import { sanitizeNextPath } from '@/lib/auth/paths'

type Props = {
  searchParams: Promise<{
    next?: string
    error?: string
  }>
}

export default async function LoginPage({ searchParams }: Props) {
  const { next, error } = await searchParams
  const nextPath = sanitizeNextPath(next)

  return (
    <LoginPageClient
      nextPath={nextPath}
      initialError={error ?? null}
    />
  )
}
