import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { validateRepo } from '@/lib/github/validate-repo'
import { fetchRepoContext } from '@/lib/github/fetch-repo-context'
import { analyzeRepo } from '@/lib/github/analyze-repo'

const bodySchema = z.object({
  repo_url: z.string().min(1),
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
