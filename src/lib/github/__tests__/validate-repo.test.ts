import { describe, it, expect } from 'vitest'
import { parseGitHubUrl } from '../validate-repo'

describe('parseGitHubUrl', () => {
  it('parses standard https URL', () => {
    expect(parseGitHubUrl('https://github.com/owner/repo')).toEqual({
      owner: 'owner',
      repo: 'repo',
    })
  })

  it('parses URL with .git suffix', () => {
    expect(parseGitHubUrl('https://github.com/owner/repo.git')).toEqual({
      owner: 'owner',
      repo: 'repo',
    })
  })

  it('parses shorthand owner/repo', () => {
    expect(parseGitHubUrl('owner/repo')).toEqual({
      owner: 'owner',
      repo: 'repo',
    })
  })

  it('parses URL with /tree/main suffix', () => {
    expect(parseGitHubUrl('https://github.com/owner/repo/tree/main')).toEqual({
      owner: 'owner',
      repo: 'repo',
    })
  })

  it('parses bare github.com URL without protocol', () => {
    expect(parseGitHubUrl('github.com/owner/repo')).toEqual({
      owner: 'owner',
      repo: 'repo',
    })
  })

  it('parses URL with www prefix', () => {
    expect(parseGitHubUrl('https://www.github.com/owner/repo')).toEqual({
      owner: 'owner',
      repo: 'repo',
    })
  })

  it('handles trailing slash', () => {
    expect(parseGitHubUrl('https://github.com/owner/repo/')).toEqual({
      owner: 'owner',
      repo: 'repo',
    })
  })

  it('handles whitespace', () => {
    expect(parseGitHubUrl('  owner/repo  ')).toEqual({
      owner: 'owner',
      repo: 'repo',
    })
  })

  it('returns null for invalid URL', () => {
    expect(parseGitHubUrl('not-a-url')).toBeNull()
  })

  it('returns null for empty string', () => {
    expect(parseGitHubUrl('')).toBeNull()
  })

  it('returns null for non-github URL', () => {
    expect(parseGitHubUrl('https://gitlab.com/owner/repo')).toBeNull()
  })
})
