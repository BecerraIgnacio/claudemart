import { getVariant, listVariants } from '@lemonsqueezy/lemonsqueezy.js'

export async function resolveVariantId(candidateId: string) {
  const variants = await listVariants({
    filter: { productId: candidateId },
    page: { size: 10 },
  })

  if (!variants.error && variants.data && variants.data.data.length > 0) {
    const preferredVariant =
      variants.data.data.find((item) => item.attributes.is_subscription) ??
      variants.data.data[0]

    return preferredVariant.id
  }

  const variant = await getVariant(candidateId)
  if (!variant.error && variant.data?.data.id) {
    return variant.data.data.id
  }

  throw new Error(`Invalid Lemon Squeezy variant or product ID: ${candidateId}`)
}
