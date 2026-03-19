import { describe, expect, it } from 'vitest'
import {
  buildLoginCallbackUrl,
  buildLoginPath,
  sanitizeNextPath,
} from '@/lib/auth/paths'

describe('auth paths', () => {
  it('keeps safe relative next paths', () => {
    expect(sanitizeNextPath('/pricing?plan=yearly')).toBe('/pricing?plan=yearly')
  })

  it('rejects external next paths', () => {
    expect(sanitizeNextPath('https://evil.example.com')).toBe('/')
    expect(sanitizeNextPath('//evil.example.com')).toBe('/')
  })

  it('builds login paths with safe next values', () => {
    expect(buildLoginPath('/compare?items=a,b')).toBe('/login?next=%2Fcompare%3Fitems%3Da%2Cb')
    expect(buildLoginPath('https://evil.example.com')).toBe('/login')
  })

  it('builds callback urls with sanitized next values', () => {
    expect(buildLoginCallbackUrl('https://claudemart.com', '/browse?q=test')).toBe(
      'https://claudemart.com/login/callback?next=%2Fbrowse%3Fq%3Dtest'
    )
    expect(buildLoginCallbackUrl('https://claudemart.com', 'https://evil.example.com')).toBe(
      'https://claudemart.com/login/callback'
    )
  })
})
