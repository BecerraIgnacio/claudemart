import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { z } from 'zod'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { isUserPro } from '@/lib/supabase/queries/subscriptions'
import { getItemBySlug } from '@/lib/supabase/queries/items'
import { abuseProtection } from '@/lib/security/config'
import { countUsageEvents, getUtcMonthStart, logUsageEvent } from '@/lib/security/usage-events'

const anthropic = new Anthropic()
const compareRequestSchema = z.object({
  slugs: z.array(z.string().trim().min(1)).min(2).max(4),
})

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

  const body = await request.json()
  const parsed = compareRequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Provide 2-4 item slugs' }, { status: 400 })
  }

  const slugs = Array.from(new Set(parsed.data.slugs))
  if (slugs.length < 2 || slugs.length > 4) {
    return NextResponse.json({ error: 'Provide 2-4 unique item slugs' }, { status: 400 })
  }

  const usage = await countUsageEvents({
    userId: user.id,
    action: 'compare',
    since: getUtcMonthStart(),
  })

  if (usage >= abuseProtection.compareMonthlyLimit) {
    return NextResponse.json(
      { error: `Monthly compare limit reached (${abuseProtection.compareMonthlyLimit}/month).` },
      { status: 429 },
    )
  }

  const results = await Promise.all(slugs.map((slug) => getItemBySlug(supabase, slug)))
  const items = results.filter(Boolean)

  if (items.length < 2) {
    return NextResponse.json({ error: 'Items not found' }, { status: 404 })
  }

  await logUsageEvent({
    userId: user.id,
    action: 'compare',
    metadata: {
      slugs,
      item_count: items.length,
    },
  })

  const itemSummaries = items.map((item) => ({
    name: item!.name,
    type: item!.type,
    description: item!.short_description,
    tags: item!.tags,
  }))

  const message = await anthropic.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: `You are comparing Claude Code marketplace items to help a developer decide which one to use.

Items to compare:
${JSON.stringify(itemSummaries, null, 2)}

Write a concise comparison in this JSON format:
{
  "summary": "A 2-3 sentence overview of the key differences between these items and when you'd choose one over the other.",
  "items": [
    {
      "name": "Item Name",
      "best_for": "One sentence: who or what scenario this item is best for",
      "strengths": ["strength 1", "strength 2"],
      "limitations": ["limitation 1"],
      "scores": {
        "ease_of_use": 85,
        "flexibility": 70,
        "code_quality": 90,
        "automation": 60,
        "breadth": 75
      }
    }
  ],
  "verdict": "One sentence final recommendation — when to pick each one."
}

For scores: rate each item 0-100 on these axes. Be honest and differentiate — don't give everything 80+. The scores should reflect real trade-offs.
- ease_of_use: How easy to set up and start using
- flexibility: How adaptable to different projects/workflows
- code_quality: How much it improves code quality/standards
- automation: How much manual work it automates
- breadth: How many areas of development it covers

Return ONLY valid JSON. Be direct and opinionated — help the user decide.`,
      },
    ],
  })

  const textBlock = message.content.find((b) => b.type === 'text')
  if (!textBlock || textBlock.type !== 'text') {
    return NextResponse.json({ error: 'No response from AI' }, { status: 500 })
  }

  try {
    let jsonStr = textBlock.text
    const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/)
    if (jsonMatch) {
      jsonStr = jsonMatch[1]
    }
    const result = JSON.parse(jsonStr.trim())
    return NextResponse.json({
      ...result,
      remaining: Math.max(0, abuseProtection.compareMonthlyLimit - usage - 1),
    })
  } catch {
    return NextResponse.json({ error: 'Failed to parse AI response' }, { status: 500 })
  }
}
