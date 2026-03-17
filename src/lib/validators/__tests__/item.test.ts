import { describe, it, expect } from 'vitest'
import { createItemSchema } from '../item'

const validItem = {
  name: 'My Agent',
  slug: 'my-agent',
  type: 'agent' as const,
  description: 'A useful agent that does things for you automatically',
  short_description: 'A useful agent that does things',
  repo_url: 'https://github.com/user/repo',
  install_command: 'claude install my-agent',
  tags: ['python', 'testing'],
}

describe('createItemSchema', () => {
  it('accepts a valid item', () => {
    const result = createItemSchema.safeParse(validItem)
    expect(result.success).toBe(true)
  })

  it('rejects slug with uppercase letters', () => {
    const result = createItemSchema.safeParse({ ...validItem, slug: 'My-Agent' })
    expect(result.success).toBe(false)
  })

  it('rejects slug with spaces', () => {
    const result = createItemSchema.safeParse({ ...validItem, slug: 'my agent' })
    expect(result.success).toBe(false)
  })

  it('rejects invalid repo_url', () => {
    const result = createItemSchema.safeParse({ ...validItem, repo_url: 'not-a-url' })
    expect(result.success).toBe(false)
  })

  it('rejects empty tags', () => {
    const result = createItemSchema.safeParse({ ...validItem, tags: [] })
    expect(result.success).toBe(false)
  })

  it('rejects more than 10 tags', () => {
    const tags = Array.from({ length: 11 }, (_, i) => `tag-${i}`)
    const result = createItemSchema.safeParse({ ...validItem, tags })
    expect(result.success).toBe(false)
  })
})
