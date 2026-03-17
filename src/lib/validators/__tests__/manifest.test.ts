import { describe, it, expect } from 'vitest'
import { marketplaceJsonSchema } from '../manifest'

const validManifest = {
  name: 'My Agent',
  type: 'agent' as const,
  description: 'A useful agent that does things for you automatically',
  short_description: 'A useful agent that does things',
  icon: 'icon.png',
  tags: ['python', 'testing'],
  install_command: 'claude install my-agent',
}

describe('marketplaceJsonSchema', () => {
  it('accepts a valid manifest', () => {
    const result = marketplaceJsonSchema.safeParse(validManifest)
    expect(result.success).toBe(true)
  })

  it('rejects missing required fields', () => {
    const result = marketplaceJsonSchema.safeParse({})
    expect(result.success).toBe(false)
  })

  it('rejects invalid type', () => {
    const result = marketplaceJsonSchema.safeParse({ ...validManifest, type: 'invalid' })
    expect(result.success).toBe(false)
  })

  it('rejects description shorter than 10 chars', () => {
    const result = marketplaceJsonSchema.safeParse({ ...validManifest, description: 'short' })
    expect(result.success).toBe(false)
  })

  it('rejects empty tags array', () => {
    const result = marketplaceJsonSchema.safeParse({ ...validManifest, tags: [] })
    expect(result.success).toBe(false)
  })

  it('rejects tags array with more than 10 items', () => {
    const tags = Array.from({ length: 11 }, (_, i) => `tag-${i}`)
    const result = marketplaceJsonSchema.safeParse({ ...validManifest, tags })
    expect(result.success).toBe(false)
  })
})
