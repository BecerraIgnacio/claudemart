import type { Metadata } from "next"
import { Crown } from "lucide-react"
import { PricingCards } from "@/components/pricing-cards"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { getUserProAccess } from "@/lib/supabase/queries/subscriptions"

export const metadata: Metadata = {
  title: "Pricing — Claude Code Marketplace",
  description: "Upgrade to PRO for AI Search and Compare features",
}

export default async function PricingPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  const access = user ? await getUserProAccess(supabase, user.id) : null
  const initialIsPro = Boolean(access)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-18">
      <div className="mb-10 text-center sm:mb-12">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-3 py-1 text-sm text-orange-400">
          <Crown className="h-4 w-4" />
          PRO
        </div>
        <h1 className="mb-3 text-3xl font-bold sm:text-4xl">Vibe coding got real</h1>
        <p className="mx-auto max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
          Become pro and get AI search and detailed comparisons.
        </p>
      </div>

      <PricingCards
        initialIsAuthenticated={Boolean(user)}
        initialIsPro={initialIsPro}
        initialProSource={access?.source ?? null}
        initialHasBillingPortal={access?.hasBillingPortal ?? false}
        initialPromoCode={access?.promoCode ?? null}
        initialCurrentPeriodEnd={access?.current_period_end ?? null}
      />
    </div>
  )
}
