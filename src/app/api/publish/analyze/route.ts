import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { validateRepo } from '@/lib/github/validate-repo'
import { fetchRepoContext } from '@/lib/github/fetch-repo-context'
import { analyzeRepo } from '@/lib/github/analyze-repo'
import { abuseProtection } from '@/lib/security/config'
import {
  countUsageEvents,
  getLatestUsageEvent,
  getUtcDayStart,
  logUsageEvent,
} from '@/lib/security/usage-events'

const bodySchema = z.object({
  repo_url: z.string().trim().min(1).max(300),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = bodySchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'repo_url is required' }, { status: 400 })
    }

    const client = await createServerSupabaseClient()
    const { data: { user } } = await client.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    console.log('[analyze] step 1: validating repo')
    const validation = await validateRepo(parsed.data.repo_url)
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }

    const { owner, repo } = validation
    console.log('[analyze] step 2: checking duplicates')

    // Check for duplicate repo_url
    const repoUrl = `https://github.com/${owner}/${repo}`
    const { data: existing } = await client
      .from('items')
      .select('id')
      .eq('repo_url', repoUrl)
      .maybeSingle()

    if (existing) {
      return NextResponse.json({ error: 'This repository has already been published.' }, { status: 409 })
    }

    const [dailyUsage, latestAnalyze] = await Promise.all([
      countUsageEvents({
        userId: user.id,
        action: 'publish_analyze',
        since: getUtcDayStart(),
      }),
      getLatestUsageEvent({
        userId: user.id,
        action: 'publish_analyze',
      }),
    ])

    if (dailyUsage >= abuseProtection.publishAnalyzeDailyLimit) {
      return NextResponse.json(
        {
          error: `Daily analyze limit reached (${abuseProtection.publishAnalyzeDailyLimit}/day). Try again tomorrow.`,
        },
        { status: 429 },
      )
    }

    if (latestAnalyze?.created_at) {
      const cooldownMs = abuseProtection.publishAnalyzeCooldownSeconds * 1000
      const elapsedMs = Date.now() - new Date(latestAnalyze.created_at).getTime()

      if (elapsedMs < cooldownMs) {
        const remainingSeconds = Math.ceil((cooldownMs - elapsedMs) / 1000)
        return NextResponse.json(
          { error: `Wait ${remainingSeconds}s before analyzing another repository.` },
          { status: 429 },
        )
      }
    }

    await logUsageEvent({
      userId: user.id,
      action: 'publish_analyze',
      metadata: {
        repo_url: repoUrl,
      },
    })

    console.log('[analyze] step 3: fetching repo context')
    const context = await fetchRepoContext(owner, repo)
    console.log('[analyze] step 4: calling Claude API')
    const analysis = await analyzeRepo(context)
    console.log('[analyze] step 5: success')

    return NextResponse.json({ analysis, owner, repo })
  } catch (err) {
    console.error('[analyze] ERROR:', err)
    const message = err instanceof Error ? err.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
