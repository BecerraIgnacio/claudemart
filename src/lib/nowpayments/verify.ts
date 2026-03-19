import crypto from 'crypto'

/**
 * Verify NOWPayments IPN webhook signature (HMAC-SHA512 with sorted payload).
 */
export function verifyIpnSignature(
  payload: Record<string, unknown>,
  signature: string,
  secret: string,
): boolean {
  const sorted = JSON.stringify(
    Object.keys(payload)
      .sort()
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = payload[key]
        return acc
      }, {}),
  )

  const hash = crypto
    .createHmac('sha512', secret)
    .update(sorted)
    .digest('hex')

  return hash === signature
}
