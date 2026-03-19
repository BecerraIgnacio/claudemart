import { lemonSqueezySetup } from '@lemonsqueezy/lemonsqueezy.js'

export function initLemonSqueezy() {
  if (!process.env.LEMONSQUEEZY_API_KEY) {
    throw new Error('Missing Lemon Squeezy env: LEMONSQUEEZY_API_KEY')
  }

  lemonSqueezySetup({
    apiKey: process.env.LEMONSQUEEZY_API_KEY,
    onError: (error) => {
      console.error('Lemon Squeezy error:', error)
    },
  })
}
