const DEFAULT_NEXT_PATH = '/'

export function sanitizeNextPath(next: string | null | undefined) {
  if (!next || !next.startsWith('/') || next.startsWith('//')) {
    return DEFAULT_NEXT_PATH
  }

  try {
    const parsed = new URL(next, 'http://localhost')
    return `${parsed.pathname}${parsed.search}${parsed.hash}` || DEFAULT_NEXT_PATH
  } catch {
    return DEFAULT_NEXT_PATH
  }
}

export function buildLoginPath(next?: string | null) {
  const safeNext = sanitizeNextPath(next)

  if (safeNext === DEFAULT_NEXT_PATH) {
    return '/login'
  }

  return `/login?next=${encodeURIComponent(safeNext)}`
}

export function buildLoginStartPath(next?: string | null) {
  const safeNext = sanitizeNextPath(next)

  if (safeNext === DEFAULT_NEXT_PATH) {
    return '/api/auth/login'
  }

  return `/api/auth/login?next=${encodeURIComponent(safeNext)}`
}

export function buildLoginCallbackUrl(origin: string, next?: string | null) {
  const safeNext = sanitizeNextPath(next)
  const url = new URL('/login/callback', origin)

  if (safeNext !== DEFAULT_NEXT_PATH) {
    url.searchParams.set('next', safeNext)
  }

  return url.toString()
}
