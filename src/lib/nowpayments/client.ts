const BASE_URL = 'https://api.nowpayments.io/v1'

function headers() {
  return {
    'x-api-key': process.env.NOWPAYMENTS_API_KEY!,
    'Content-Type': 'application/json',
  }
}

export async function npFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      ...headers(),
      ...options?.headers,
    },
  })

  if (!res.ok) {
    const body = await res.text()
    throw new Error(`NOWPayments API error ${res.status}: ${body}`)
  }

  return res.json() as Promise<T>
}
