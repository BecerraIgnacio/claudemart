import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { generateUniqueSlug, createItem } from '@/lib/supabase/queries/items-mutations'

const publishItemSchema = z.object({
  name: z.string().min(1).max(100),
  type: z.enum(['agent', 'skill', 'plugin', 'pack']),
  description: z.string().min(10).max(5000),
  short_description: z.string().min(10).max(200),
  tags: z.array(z.string()).min(1).max(10),
  install_command: z.string().min(1),
  repo_url: z.string().min(1),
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

    const slug = await generateUniqueSlug(client, parsed.data.name)

    const item = await createItem(client, {
      slug,
      name: parsed.data.name,
      type: parsed.data.type,
      description: parsed.data.description,
      short_description: parsed.data.short_description,
      tags: parsed.data.tags,
      install_command: parsed.data.install_command,
      repo_url: parsed.data.repo_url,
      author_id: user.id,
    })

    return NextResponse.json(item, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
