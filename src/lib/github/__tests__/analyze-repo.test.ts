import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { RepoContext } from '../fetch-repo-context'
import { marketplaceJsonSchema } from '../../validators/manifest'
import { ALL_TAGS } from '../../constants/tags'

const VALID_RESPONSE = {
  name: 'Test Agent',
  type: 'agent',
  description: 'A test agent that helps with testing automation and quality assurance.',
  short_description: 'Test automation agent',
  tags: ['testing', 'python'],
  install_command: 'claude install owner/test-agent',
}

const mockCreate = vi.fn().mockResolvedValue({
  choices: [{ message: { content: JSON.stringify(VALID_RESPONSE) } }],
})

vi.mock('openai', () => {
  return {
    default: class MockOpenAI {
      chat = {
        completions: {
          create: mockCreate,
        },
      }
    },
  }
})

const MOCK_CONTEXT: RepoContext = {
  owner: 'owner',
  repo: 'test-agent',
  description: 'A test agent',
  topics: ['testing', 'ai'],
  language: 'Python',
  readme: '# Test Agent\nThis is a test agent.',
  fileTree: ['README.md', 'src/', 'pyproject.toml'],
}

describe('analyzeRepo', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockCreate.mockResolvedValue({
      choices: [{ message: { content: JSON.stringify(VALID_RESPONSE) } }],
    })
  })

  it('returns a valid MarketplaceJson object', async () => {
    const { analyzeRepo } = await import('../analyze-repo')
    const result = await analyzeRepo(MOCK_CONTEXT)

    expect(() => marketplaceJsonSchema.parse(result)).not.toThrow()
  })

  it('returns tags from ALL_TAGS', async () => {
    const { analyzeRepo } = await import('../analyze-repo')
    const result = await analyzeRepo(MOCK_CONTEXT)

    for (const tag of result.tags) {
      expect(ALL_TAGS).toContain(tag)
    }
  })

  it('returns a valid item type', async () => {
    const { analyzeRepo } = await import('../analyze-repo')
    const result = await analyzeRepo(MOCK_CONTEXT)

    expect(['agent', 'skill', 'plugin', 'pack']).toContain(result.type)
  })

  it('throws on empty OpenAI response', async () => {
    mockCreate.mockResolvedValueOnce({
      choices: [{ message: { content: null } }],
    })

    const { analyzeRepo } = await import('../analyze-repo')
    await expect(analyzeRepo(MOCK_CONTEXT)).rejects.toThrow()
  })
})
