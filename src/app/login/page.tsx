import { redirect } from 'next/navigation'
import { LoginPageClient } from '@/components/auth/login-page-client'
import { buildLoginStartPath, sanitizeNextPath } from '@/lib/auth/paths'

type Props = {
  searchParams: Promise<{
    next?: string
    error?: string
  }>
}

export default async function LoginPage({ searchParams }: Props) {
  const { next, error } = await searchParams
  const nextPath = sanitizeNextPath(next)

  if (!error) {
    redirect(buildLoginStartPath(nextPath))
  }

  return (
    <LoginPageClient
      nextPath={nextPath}
      initialError={error ?? null}
    />
  )
}
