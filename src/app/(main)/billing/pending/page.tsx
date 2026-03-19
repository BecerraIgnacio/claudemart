import type { Metadata } from "next"
import Link from "next/link"
import { Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Payment Pending — Claude Code Marketplace",
}

export default function BillingPendingPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <div
        className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
        style={{ background: "rgba(251,146,60,0.1)" }}
      >
        <Clock className="h-8 w-8 text-orange-400" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Payment Partially Received</h1>
      <p className="text-muted-foreground mb-8">
        We received a partial payment. Your subscription will activate once the full amount is confirmed on the blockchain. This usually takes a few minutes.
      </p>
      <Link
        href="/"
        className="inline-flex items-center rounded-lg border border-border px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-white hover:border-white/20"
      >
        Back to Marketplace
      </Link>
    </div>
  )
}
