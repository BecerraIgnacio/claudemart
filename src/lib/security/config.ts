function parsePositiveInt(name: string, fallback: number) {
  const raw = process.env[name]
  if (!raw) return fallback

  const parsed = Number.parseInt(raw, 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}

function parseCsv(name: string) {
  return (process.env[name] ?? '')
    .split(',')
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean)
}

export const abuseProtection = {
  compareMonthlyLimit: parsePositiveInt('COMPARE_MONTHLY_LIMIT', 100),
  publishAnalyzeDailyLimit: parsePositiveInt('PUBLISH_ANALYZE_DAILY_LIMIT', 30),
  publishAnalyzeCooldownSeconds: parsePositiveInt('PUBLISH_ANALYZE_COOLDOWN_SECONDS', 20),
  publishBurstLimit: parsePositiveInt('PUBLISH_BURST_LIMIT', 3),
  publishBurstWindowMinutes: parsePositiveInt('PUBLISH_BURST_WINDOW_MINUTES', 10),
  publishDailyLimit: parsePositiveInt('PUBLISH_DAILY_LIMIT', 12),
  publishMonthlyLimit: parsePositiveInt('PUBLISH_MONTHLY_LIMIT', 25),
  publishCooldownSeconds: parsePositiveInt('PUBLISH_COOLDOWN_SECONDS', 45),
  verifiedPublisherIds: parseCsv('PUBLISH_VERIFIED_USER_IDS'),
  verifiedPublisherUsernames: parseCsv('PUBLISH_VERIFIED_GITHUB_USERNAMES'),
}

export function isVerifiedPublisher({
  userId,
  githubUsername,
}: {
  userId: string
  githubUsername?: string | null
}) {
  const normalizedUserId = userId.trim().toLowerCase()
  const normalizedUsername = githubUsername?.trim().toLowerCase()

  return (
    abuseProtection.verifiedPublisherIds.includes(normalizedUserId) ||
    (normalizedUsername
      ? abuseProtection.verifiedPublisherUsernames.includes(normalizedUsername)
      : false)
  )
}
