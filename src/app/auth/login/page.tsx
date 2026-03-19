import { redirect } from 'next/navigation'
import { buildLoginPath } from '@/lib/auth/paths'

type Props = {
  searchParams: Promise<{
    next?: string
  }>
}

export default async function LegacyAuthLoginPage({ searchParams }: Props) {
  const { next } = await searchParams
  redirect(buildLoginPath(next))
}
