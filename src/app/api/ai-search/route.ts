import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@supabase/supabase-js'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { isUserPro } from '@/lib/supabase/queries/subscriptions'
import { getItems } from '@/lib/supabase/queries/items'

const anthropic = new Anthropic()
const DAILY_LIMIT = 10

function getServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  )
}

async function getTodayUsage(userId: string): Promise<number> {
  const service = getServiceClient()
  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)

  const { count } = await service
    .from('ai_search_log')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .gte('created_at', todayStart.toISOString())

  return count ?? 0
}

async function logUsage(userId: string) {
  const service = getServiceClient()
  await service.from('ai_search_log').insert({ user_id: userId })
}

export async function POST(request: Request) {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const pro = await isUserPro(supabase, user.id)
  if (!pro) {
    return NextResponse.json({ error: 'PRO subscription required' }, { status: 403 })
  }

  // Check daily rate limit
  const usage = await getTodayUsage(user.id)
  if (usage >= DAILY_LIMIT) {
    return NextResponse.json(
      { error: `Daily limit reached (${DAILY_LIMIT} searches/day). Try again tomorrow.` },
      { status: 429 },
    )
  }

  const { prompt } = await request.json()
  if (!prompt || typeof prompt !== 'string' || prompt.length > 500) {
    return NextResponse.json({ error: 'Invalid prompt' }, { status: 400 })
  }

  // Fetch all items to provide as context
  const { items } = await getItems(supabase, { limit: 200 })

  const catalog = items.map((item) => ({
    slug: item.slug,
    name: item.name,
    type: item.type,
    description: item.short_description,
    tags: item.tags,
    vote_count: item.vote_count,
    install_count: item.install_count,
  }))

  const message = await anthropic.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: `You are a Claude Code marketplace assistant. A user wants to build something and needs help finding the right combination of agents, skills, plugins, and packs.

Here is the catalog of available items:
${JSON.stringify(catalog, null, 2)}

The user describes what they're building:
"${prompt}"

Recommend 3-8 items from the catalog that form the best stack for their use case. Return ONLY valid JSON in this format:
{
  "bundle_name": "A short, catchy name for this stack (e.g. 'Python API Starter Kit')",
  "reasoning": "A 2-3 sentence explanation of why these items work well together as a stack. Explain how they complement each other and how the stack covers the user's needs end-to-end — from development to testing to deployment.",
  "items": [
    {
      "slug": "the-item-slug",
      "reason": "One sentence on what this specific item provides for their project"
    }
  ]
}

Only recommend items that exist in the catalog. Focus on how the items complement each other as a cohesive stack, not just individual relevance.`,
      },
    ],
  })

  const textBlock = message.content.find((b) => b.type === 'text')
  if (!textBlock || textBlock.type !== 'text') {
    return NextResponse.json({ error: 'No response from AI' }, { status: 500 })
  }

  try {
    // Extract JSON from response (handle markdown code blocks)
    let jsonStr = textBlock.text
    const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/)
    if (jsonMatch) {
      jsonStr = jsonMatch[1]
    }
    const result = JSON.parse(jsonStr.trim())

    // Log usage after successful response
    await logUsage(user.id)

    // Map slugs back to full items
    const recommendedItems = result.items
      .map((rec: { slug: string; reason: string }) => {
        const item = items.find((i) => i.slug === rec.slug)
        return item ? { ...item, reason: rec.reason } : null
      })
      .filter(Boolean)

    return NextResponse.json({
      bundle_name: result.bundle_name,
      reasoning: result.reasoning,
      items: recommendedItems,
      remaining: DAILY_LIMIT - usage - 1,
    })
  } catch {
    return NextResponse.json({ error: 'Failed to parse AI response' }, { status: 500 })
  }
}
