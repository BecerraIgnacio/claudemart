import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { recordInstallSchema } from '@/lib/validators/install'
import { recordInstall, hasRecentInstall } from '@/lib/supabase/queries/installs'

function hashIp(ip: string): Promise<string> {
  const encoder = new TextEncoder()
  return crypto.subtle.digest('SHA-256', encoder.encode(ip)).then((buf) => {
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = recordInstallSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    }

    const forwarded = request.headers.get('x-forwarded-for')
    const realIp = request.headers.get('x-real-ip')
    const ip = forwarded?.split(',')[0]?.trim() || realIp || 'unknown'
    const ipHash = await hashIp(ip)

    const client = await createServerSupabaseClient()

    const recent = await hasRecentInstall(client, parsed.data.item_id, ipHash)
    if (recent) {
      return NextResponse.json({ success: true })
    }

    await recordInstall(client, parsed.data.item_id, ipHash)

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
