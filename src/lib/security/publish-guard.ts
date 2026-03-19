import { abuseProtection, isVerifiedPublisher } from '@/lib/security/config'
import { createServiceSupabaseClient } from '@/lib/supabase/service'

type PublishDraft = {
  name: string
  description: string
  short_description: string
  install_command: string
}

function countUrls(value: string) {
  return value.match(/https?:\/\/|www\./gi)?.length ?? 0
}

function tokenize(value: string) {
  return value.toLowerCase().match(/[a-z0-9]+/g) ?? []
}

function hasRepeatedWordRun(words: string[], limit: number) {
  let longestRun = 1
  let currentRun = 1

  for (let i = 1; i < words.length; i++) {
    if (words[i] === words[i - 1]) {
      currentRun += 1
      longestRun = Math.max(longestRun, currentRun)
    } else {
      currentRun = 1
    }
  }

  return longestRun >= limit
}

function hasVeryLowWordVariety(words: string[]) {
  if (words.length < 24) {
    return false
  }

  return new Set(words).size / words.length < 0.35
}

function normalizeText(value: string) {
  return value.trim().replace(/\s+/g, ' ')
}

export function getPublishSpamReason(draft: PublishDraft) {
  const description = normalizeText(draft.description)
  const shortDescription = normalizeText(draft.short_description)
  const combinedText = `${draft.name} ${shortDescription} ${description}`.trim()
  const words = tokenize(combinedText)
  const totalUrls =
    countUrls(draft.description) +
    countUrls(draft.short_description) +
    countUrls(draft.install_command)

  if (description.length >= 40 && description === shortDescription) {
    return 'Description and short description cannot be the same.'
  }

  if (/(.)\1{9,}/.test(combinedText)) {
    return 'Listing content looks repetitive or spammy.'
  }

  if (hasRepeatedWordRun(words, 8) || hasVeryLowWordVariety(words)) {
    return 'Listing content looks repetitive or spammy.'
  }

  if (totalUrls > 6) {
    return 'Listing contains too many external links.'
  }

  return null
}

export async function getPublishActivity(userId: string) {
  const service = createServiceSupabaseClient()
  const now = new Date()
  const burstStart = new Date(now.getTime() - abuseProtection.publishBurstWindowMinutes * 60_000)
  const dayStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1))

  const [burst, daily, monthly, latest] = await Promise.all([
    service
      .from('items')
      .select('id', { count: 'exact', head: true })
      .eq('author_id', userId)
      .gte('created_at', burstStart.toISOString()),
    service
      .from('items')
      .select('id', { count: 'exact', head: true })
      .eq('author_id', userId)
      .gte('created_at', dayStart.toISOString()),
    service
      .from('items')
      .select('id', { count: 'exact', head: true })
      .eq('author_id', userId)
      .gte('created_at', monthStart.toISOString()),
    service
      .from('items')
      .select('created_at')
      .eq('author_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
  ])

  if (burst.error) throw burst.error
  if (daily.error) throw daily.error
  if (monthly.error) throw monthly.error
  if (latest.error) throw latest.error

  return {
    burstCount: burst.count ?? 0,
    dailyCount: daily.count ?? 0,
    monthlyCount: monthly.count ?? 0,
    lastPublishedAt: latest.data?.created_at ?? null,
  }
}

export function getPublishLimitError({
  activity,
  userId,
  githubUsername,
}: {
  activity: Awaited<ReturnType<typeof getPublishActivity>>
  userId: string
  githubUsername?: string | null
}) {
  if (activity.burstCount >= abuseProtection.publishBurstLimit) {
    return `Slow down. You can publish up to ${abuseProtection.publishBurstLimit} items every ${abuseProtection.publishBurstWindowMinutes} minutes.`
  }

  if (activity.dailyCount >= abuseProtection.publishDailyLimit) {
    return `Daily publish limit reached (${abuseProtection.publishDailyLimit}/day). Try again tomorrow.`
  }

  const verifiedPublisher = isVerifiedPublisher({ userId, githubUsername })
  if (!verifiedPublisher && activity.monthlyCount >= abuseProtection.publishMonthlyLimit) {
    return `Publishing verification required after ${abuseProtection.publishMonthlyLimit} items this month. Add the account to the verified publisher allowlist before publishing more.`
  }

  if (activity.lastPublishedAt) {
    const elapsedMs = Date.now() - new Date(activity.lastPublishedAt).getTime()
    const cooldownMs = abuseProtection.publishCooldownSeconds * 1000

    if (elapsedMs < cooldownMs) {
      const remainingSeconds = Math.ceil((cooldownMs - elapsedMs) / 1000)
      return `Wait ${remainingSeconds}s before publishing another item.`
    }
  }

  return null
}
