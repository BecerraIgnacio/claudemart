import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Payment Successful — Claude Code Marketplace",
}

export default function BillingSuccessPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <div
        className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
        style={{ background: "rgba(34,197,94,0.1)" }}
      >
        <CheckCircle2 className="h-8 w-8 text-green-400" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Payment Successful!</h1>
      <p className="text-muted-foreground mb-8">
        Your PRO subscription is now active. Enjoy AI Search, Compare, and all PRO features.
      </p>
      <Link
        href="/"
        className="inline-flex items-center rounded-lg bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
      >
        Go to Marketplace
      </Link>
    </div>
  )
}
