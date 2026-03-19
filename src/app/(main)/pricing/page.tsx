import type { Metadata } from "next"
import { Crown } from "lucide-react"
import { PricingCards } from "@/components/pricing-cards"

export const metadata: Metadata = {
  title: "Pricing — Claude Code Marketplace",
  description: "Upgrade to PRO for AI Search and Compare features",
}

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-3 py-1 text-sm text-orange-400 mb-4">
          <Crown className="h-4 w-4" />
          PRO
        </div>
        <h1 className="text-3xl font-bold mb-3">Choose your plan</h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Get the most out of the Claude Code Marketplace with AI-powered search and item comparison.
        </p>
      </div>

      <PricingCards />
    </div>
  )
}
