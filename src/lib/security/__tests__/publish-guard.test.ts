import { describe, expect, it } from 'vitest'
import { getPublishSpamReason } from '@/lib/security/publish-guard'

describe('getPublishSpamReason', () => {
  it('allows a normal listing', () => {
    const reason = getPublishSpamReason({
      name: 'Repo Inspector',
      short_description: 'Scans Claude Code repos and summarizes the useful parts.',
      description:
        'Repo Inspector analyzes a repository structure, highlights the important files, and gives a short summary so developers can evaluate tools faster.',
      install_command: 'claude install repo-inspector',
    })

    expect(reason).toBeNull()
  })

  it('flags highly repetitive content', () => {
    const reason = getPublishSpamReason({
      name: 'Spam Tool',
      short_description: 'spam spam spam spam spam spam spam spam',
      description:
        'spam spam spam spam spam spam spam spam spam spam spam spam spam spam spam spam spam spam spam spam spam spam spam spam',
      install_command: 'claude install spam-tool',
    })

    expect(reason).toBe('Listing content looks repetitive or spammy.')
  })

  it('flags too many external links', () => {
    const reason = getPublishSpamReason({
      name: 'Link Farm',
      short_description: 'Visit https://a.com https://b.com https://c.com for more.',
      description:
        'Useful docs at https://d.com and https://e.com and https://f.com and https://g.com.',
      install_command: 'claude install link-farm',
    })

    expect(reason).toBe('Listing contains too many external links.')
  })
})
