"use client"

import Link from "next/link"
import { Crown, Lock } from "lucide-react"
import { usePro } from "@/lib/hooks/use-pro"

export function ProGate({
  children,
  feature,
  initialIsPro,
}: {
  children: React.ReactNode
  feature: string
  initialIsPro?: boolean
}) {
  const { isPro, loading } = usePro()
  const hasInitialValue = typeof initialIsPro === "boolean"
  const displayIsPro = hasInitialValue ? initialIsPro : isPro
  const displayLoading = hasInitialValue ? false : loading

  if (displayLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
      </div>
    )
  }

  if (!displayIsPro) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
          style={{ background: "rgba(251,146,60,0.1)" }}
        >
          <Lock className="h-8 w-8 text-orange-400" />
        </div>
        <h2 className="text-xl font-bold mb-2">PRO Feature</h2>
        <p className="text-muted-foreground mb-6">
          {feature} is available exclusively for PRO members.
        </p>
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
        >
          <Crown className="h-4 w-4" />
          Upgrade to PRO
        </Link>
      </div>
    )
  }

  return <>{children}</>
}
