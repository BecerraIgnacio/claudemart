import { act, renderHook, waitFor } from '@testing-library/react'
import type { Session, User as AuthUser } from '@supabase/supabase-js'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { User } from '@/types'
import { useUser } from '../use-user'

const getSessionMock = vi.fn()
const onAuthStateChangeMock = vi.fn()
const maybeSingleMock = vi.fn()
const syncProfileMock = vi.fn()
const unsubscribeMock = vi.fn()

let authStateCallback: ((event: string, session: Session | null) => void) | null = null

vi.mock('@/lib/supabase/client', () => ({
  createClient: () => ({
    auth: {
      getSession: getSessionMock,
      onAuthStateChange: onAuthStateChangeMock,
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          maybeSingle: maybeSingleMock,
        }),
      }),
    }),
  }),
}))

vi.mock('@/lib/auth/sync-profile', () => ({
  syncProfileFromAuthUser: (...args: unknown[]) => syncProfileMock(...args),
}))

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (error?: unknown) => void

  const promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })

  return { promise, resolve, reject }
}

const authUser = {
  id: 'user-1',
  email: 'nacho@example.com',
  created_at: '2026-03-19T00:00:00.000Z',
  user_metadata: {
    user_name: 'nacho',
    full_name: 'Nacho',
    avatar_url: 'https://avatars.githubusercontent.com/u/12345',
    provider_id: '12345',
  },
} as unknown as AuthUser

const session = {
  user: authUser,
} as unknown as Session

const dbUser: User = {
  id: 'user-1',
  github_id: 12345,
  username: 'nacho',
  display_name: 'Nacho',
  avatar_url: 'https://avatars.githubusercontent.com/u/12345',
  bio: null,
  website_url: null,
  github_url: 'https://github.com/nacho',
  created_at: '2026-03-19T00:00:00.000Z',
}

describe('useUser', () => {
  beforeEach(() => {
    getSessionMock.mockReset()
    onAuthStateChangeMock.mockReset()
    maybeSingleMock.mockReset()
    syncProfileMock.mockReset()
    unsubscribeMock.mockReset()
    authStateCallback = null

    onAuthStateChangeMock.mockImplementation((callback) => {
      authStateCallback = callback
      return {
        data: {
          subscription: {
            unsubscribe: unsubscribeMock,
          },
        },
      }
    })
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('exposes the authenticated user before the profile query resolves', async () => {
    const profileLookup = deferred<{ data: User | null; error: { message: string } | null }>()

    getSessionMock.mockResolvedValue({ data: { session } })
    maybeSingleMock.mockReturnValue(profileLookup.promise)

    const { result } = renderHook(() => useUser())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.isAuthenticated).toBe(true)
    expect(result.current.authUser?.id).toBe(authUser.id)
    expect(result.current.user?.username).toBe('nacho')

    profileLookup.resolve({ data: dbUser, error: null })

    await waitFor(() => expect(result.current.user).toEqual(dbUser))
  })

  it('bootstraps the profile when the row does not exist yet', async () => {
    getSessionMock.mockResolvedValue({ data: { session } })
    maybeSingleMock.mockResolvedValue({ data: null, error: null })
    syncProfileMock.mockResolvedValue({ profile: dbUser, error: null })

    const { result } = renderHook(() => useUser())

    await waitFor(() => expect(syncProfileMock).toHaveBeenCalledWith(authUser))
    expect(result.current.isAuthenticated).toBe(true)
    expect(result.current.user).toEqual(dbUser)
    expect(result.current.error).toBeNull()
  })

  it('clears user state on sign out', async () => {
    getSessionMock.mockResolvedValue({ data: { session } })
    maybeSingleMock.mockResolvedValue({ data: dbUser, error: null })

    const { result } = renderHook(() => useUser())

    await waitFor(() => expect(result.current.isAuthenticated).toBe(true))

    act(() => {
      authStateCallback?.('SIGNED_OUT', null)
    })

    await waitFor(() => expect(result.current.isAuthenticated).toBe(false))
    expect(result.current.user).toBeNull()
    expect(result.current.authUser).toBeNull()
  })
})
