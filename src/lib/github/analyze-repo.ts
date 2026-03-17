import OpenAI from 'openai'
import type { RepoContext } from './fetch-repo-context'
import { marketplaceJsonSchema } from '../validators/manifest'
import type { MarketplaceJson } from '../validators/manifest'
import { ALL_TAGS } from '../constants/tags'

const SYSTEM_PROMPT = `You are an expert at analyzing GitHub repositories for a Claude Code marketplace.
Given repository metadata, README content, and file tree, determine the best classification and generate marketplace listing details.

You MUST respond with valid JSON matching this exact shape:
{
  "name": "string (1-100 chars, human-friendly display name)",
  "type": "agent" | "skill" | "plugin" | "pack",
  "description": "string (10-5000 chars, detailed markdown description)",
  "short_description": "string (10-200 chars, one-line summary)",
  "tags": ["array of 1-10 tags from the allowed list"],
  "install_command": "string (the command to install/use this item)"
}

Type guidelines:
- "agent": Autonomous AI agents that perform complex multi-step tasks
- "skill": Reusable slash commands or prompt snippets
- "plugin": Tool integrations or MCP servers
- "pack": Configuration packs, settings, or bundled collections

Allowed tags: ${ALL_TAGS.join(', ')}

For install_command, prefer \`claude install\` style commands when appropriate, or the repo's documented install method.`

function buildUserPrompt(ctx: RepoContext): string {
  const parts = [
    `Repository: ${ctx.owner}/${ctx.repo}`,
    ctx.description ? `Description: ${ctx.description}` : null,
    ctx.language ? `Primary language: ${ctx.language}` : null,
    ctx.topics.length > 0 ? `Topics: ${ctx.topics.join(', ')}` : null,
    ctx.fileTree.length > 0 ? `\nFile tree (top-level):\n${ctx.fileTree.join('\n')}` : null,
    ctx.readme ? `\nREADME:\n${ctx.readme}` : null,
  ]
  return parts.filter(Boolean).join('\n')
}

export async function analyzeRepo(ctx: RepoContext): Promise<MarketplaceJson> {
  const client = new OpenAI()

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: buildUserPrompt(ctx) },
    ],
    temperature: 0.3,
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error('No response from OpenAI')
  }

  const parsed = JSON.parse(content)
  return marketplaceJsonSchema.parse(parsed)
}
