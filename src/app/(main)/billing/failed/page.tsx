import type { Metadata } from "next"
import Link from "next/link"
import { XCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Payment Failed — Claude Code Marketplace",
}

export default function BillingFailedPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <div
        className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
        style={{ background: "rgba(239,68,68,0.1)" }}
      >
        <XCircle className="h-8 w-8 text-red-400" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Payment Failed</h1>
      <p className="text-muted-foreground mb-8">
        Something went wrong with your payment. No charges were made. Please try again.
      </p>
      <Link
        href="/pricing"
        className="inline-flex items-center rounded-lg bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
      >
        Try Again
      </Link>
    </div>
  )
}
