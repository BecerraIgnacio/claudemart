import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { generateUniqueSlug, createItem } from '@/lib/supabase/queries/items-mutations'
import { validateRepo } from '@/lib/github/validate-repo'
import { getPublishActivity, getPublishLimitError, getPublishSpamReason } from '@/lib/security/publish-guard'
import { hoursAgo, hasRecentUsageEvent } from '@/lib/security/usage-events'

const publishItemSchema = z.object({
  name: z.string().trim().min(1).max(100),
  type: z.enum(['agent', 'skill', 'plugin', 'pack']),
  description: z.string().trim().min(10).max(5000),
  short_description: z.string().trim().min(10).max(200),
  tags: z.array(z.string().trim().min(1).max(40)).min(1).max(10),
  install_command: z.string().trim().min(1).max(500),
  repo_url: z.string().trim().min(1).max(300),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = publishItemSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    }

    const client = await createServerSupabaseClient()
    const { data: { user } } = await client.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const validation = await validateRepo(parsed.data.repo_url)
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }

    const repoUrl = `https://github.com/${validation.owner}/${validation.repo}`
    const analyzedRecently = await hasRecentUsageEvent({
      userId: user.id,
      action: 'publish_analyze',
      since: hoursAgo(24),
      metadataContains: {
        repo_url: repoUrl,
      },
    })

    if (!analyzedRecently) {
      return NextResponse.json(
        { error: 'Analyze this repository again before publishing it.' },
        { status: 400 },
      )
    }

    const spamReason = getPublishSpamReason(parsed.data)
    if (spamReason) {
      return NextResponse.json({ error: spamReason }, { status: 400 })
    }

    const { data: existing } = await client
      .from('items')
      .select('id')
      .eq('repo_url', repoUrl)
      .maybeSingle()

    if (existing) {
      return NextResponse.json({ error: 'This repository has already been published.' }, { status: 409 })
    }

    const publishActivity = await getPublishActivity(user.id)
    const publishLimitError = getPublishLimitError({
      activity: publishActivity,
      userId: user.id,
      githubUsername: user.user_metadata.user_name ?? user.user_metadata.preferred_username ?? null,
    })

    if (publishLimitError) {
      return NextResponse.json({ error: publishLimitError }, { status: 429 })
    }

    const normalizedTags = Array.from(new Set(parsed.data.tags.map((tag) => tag.trim().toLowerCase())))
    const slug = await generateUniqueSlug(client, parsed.data.name)

    const item = await createItem(client, {
      slug,
      name: parsed.data.name,
      type: parsed.data.type,
      description: parsed.data.description,
      short_description: parsed.data.short_description,
      tags: normalizedTags,
      install_command: parsed.data.install_command,
      repo_url: repoUrl,
      author_id: user.id,
    })

    return NextResponse.json(item, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
