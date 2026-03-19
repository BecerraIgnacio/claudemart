import Anthropic from '@anthropic-ai/sdk'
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

IMPORTANT: Select only 2-5 tags that are most relevant to the repository. Do NOT select all tags — only pick the ones that directly apply.

For install_command, prefer \`claude install\` style commands when appropriate, or the repo's documented install method.

Respond with ONLY valid JSON, no markdown fences or extra text.`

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
  const client = new Anthropic()

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: [
      { role: 'user', content: buildUserPrompt(ctx) },
    ],
  })

  const textBlock = response.content.find((block) => block.type === 'text')
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from Anthropic')
  }

  // Strip markdown code fences if present
  let jsonText = textBlock.text.trim()
  const fenceMatch = jsonText.match(/^```(?:json)?\s*\n?([\s\S]*?)\n?```$/)
  if (fenceMatch) {
    jsonText = fenceMatch[1].trim()
  }

  const parsed = JSON.parse(jsonText)
  return marketplaceJsonSchema.parse(parsed)
}
