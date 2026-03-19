"use client"

import { useId, useState } from "react"
import { useRouter } from "next/navigation"
import { Check, Crown, ExternalLink, Loader2, TicketPercent } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { usePro } from "@/lib/hooks/use-pro"
import { useUser } from "@/lib/hooks/use-user"
import { cn } from "@/lib/utils"

type BillingCycle = "monthly" | "yearly"

type BillingPlan = {
  price: string
  period: string
  note: string
}

const freeFeatures = [
  "Browse and save items",
  "Create bundles",
  "Vote and comment",
]

const proFeatures = [
  "AI Search",
  "Compare items",
  "Priority support",
]

const billingPlans: Record<BillingCycle, BillingPlan> = {
  monthly: {
    price: "$4.99",
    period: "/month",
    note: "7-day free trial",
  },
  yearly: {
    price: "$49.99",
    period: "/year",
    note: "2 months free",
  },
}

function BillingSelector({
  billingCycle,
  onChange,
}: {
  billingCycle: BillingCycle
  onChange: (value: BillingCycle) => void
}) {
  return (
    <div className="mx-auto flex w-full max-w-sm rounded-2xl border border-white/10 bg-white/[0.03] p-1">
      {(["monthly", "yearly"] as BillingCycle[]).map((option) => {
        const selected = billingCycle === option

        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option)}
            className={cn(
              "flex-1 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
              selected ? "bg-orange-500 text-white" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {option === "monthly" ? "Monthly" : "Yearly"}
          </button>
        )
      })}
    </div>
  )
}

function FeatureList({
  features,
  iconClassName,
}: {
  features: string[]
  iconClassName: string
}) {
  return (
    <ul className="space-y-2.5">
      {features.map((feature) => (
        <li key={feature} className="flex items-center gap-3 text-sm">
          <Check className={cn("h-4 w-4 shrink-0", iconClassName)} />
          <span className="text-muted-foreground">{feature}</span>
        </li>
      ))}
    </ul>
  )
}

export function PricingCards({
  initialIsAuthenticated = false,
  initialIsPro = false,
  initialProSource = null,
  initialHasBillingPortal = false,
  initialPromoCode = null,
  initialCurrentPeriodEnd = null,
}: {
  initialIsAuthenticated?: boolean
  initialIsPro?: boolean
  initialProSource?: "subscription" | "promo" | null
  initialHasBillingPortal?: boolean
  initialPromoCode?: string | null
  initialCurrentPeriodEnd?: string | null
}) {
  const router = useRouter()
  const redeemInputId = useId()
  const { isAuthenticated, loading: userLoading, error: userError } = useUser()
  const { isPro, source, hasBillingPortal, promoCode, currentPeriodEnd, loading: proLoading, error: proError } = usePro()
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly")
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [portalLoading, setPortalLoading] = useState(false)
  const [redeemLoading, setRedeemLoading] = useState(false)
  const [redeemCode, setRedeemCode] = useState("")
  const [actionMessage, setActionMessage] = useState<string | null>(null)

  const displayIsAuthenticated = initialIsAuthenticated || isAuthenticated
  const displayIsPro = initialIsPro || isPro
  const displayProSource = initialProSource ?? source
  const displayHasBillingPortal = initialHasBillingPortal || hasBillingPortal
  const displayPromoCode = initialPromoCode ?? promoCode
  const displayCurrentPeriodEnd = initialCurrentPeriodEnd ?? currentPeriodEnd
  const loading = false
  const activePlan = billingPlans[billingCycle]
  const plan = billingCycle === "yearly" ? "yearly" : "monthly"
  const loadingDetails = [
    `server auth: ${initialIsAuthenticated ? "signed in" : "signed out"}`,
    `user hook: ${userLoading ? "loading" : userError ? userError : isAuthenticated ? "signed in" : "signed out"}`,
    `pro hook: ${proLoading ? "loading" : proError ? proError : isPro ? "active" : "free"}`,
  ]

  const fetchWithTimeout = async (input: RequestInfo | URL, init: RequestInit, timeoutMs = 12000) => {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

    try {
      return await fetch(input, { ...init, signal: controller.signal })
    } finally {
      clearTimeout(timeoutId)
    }
  }

  const handleCheckout = async () => {
    setActionMessage(null)
    setCheckoutLoading(true)

    try {
      const res = await fetchWithTimeout(
        "/api/lemonsqueezy/checkout",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan }),
        },
        12000
      )

      const data = await res.json().catch(() => ({}))

      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Could not create checkout.")
      }

      window.location.assign(data.url)
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setActionMessage("Checkout request timed out. Check your local API route and Lemon Squeezy config.")
        return
      }

      setActionMessage(
        error instanceof Error ? error.message : "Could not open checkout right now. Please try again."
      )
    } finally {
      setCheckoutLoading(false)
    }
  }

  const handlePortal = async () => {
    setActionMessage(null)
    setPortalLoading(true)

    try {
      const res = await fetchWithTimeout("/api/lemonsqueezy/portal", { method: "POST" }, 12000)
      const data = await res.json().catch(() => ({}))

      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Could not open the billing portal.")
      }

      window.open(data.url, "_blank", "noopener,noreferrer")
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setActionMessage("Billing portal request timed out. Check your local API route.")
        return
      }

      setActionMessage(
        error instanceof Error ? error.message : "Could not open the billing portal right now. Please try again."
      )
    } finally {
      setPortalLoading(false)
    }
  }

  const handleRedeem = async () => {
    if (!redeemCode.trim()) {
      setActionMessage("Enter a promo code first.")
      return
    }

    setActionMessage(null)
    setRedeemLoading(true)

    try {
      const res = await fetchWithTimeout(
        "/api/promo/redeem",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: redeemCode.trim().toUpperCase() }),
        },
        12000
      )

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        throw new Error(data.error ?? "Could not redeem promo code.")
      }

      setRedeemCode("")
      setActionMessage(`Promo code ${data.code} applied. PRO access is now active.`)
      router.refresh()
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setActionMessage("Promo redemption timed out. Check your local API route.")
        return
      }

      setActionMessage(
        error instanceof Error ? error.message : "Could not redeem promo code right now. Please try again."
      )
    } finally {
      setRedeemLoading(false)
    }
  }

  const promoStatusMessage =
    displayProSource === "promo"
      ? displayCurrentPeriodEnd
        ? `PRO unlocked with ${displayPromoCode}. Access runs until ${new Date(displayCurrentPeriodEnd).toLocaleDateString()}.`
        : `PRO unlocked with ${displayPromoCode}. This code gives unlimited access.`
      : null

  return (
    <div className="space-y-5">
      <BillingSelector billingCycle={billingCycle} onChange={setBillingCycle} />

      {actionMessage ? (
        <div className="mx-auto max-w-3xl rounded-2xl border border-orange-500/20 bg-orange-500/10 px-4 py-3 text-sm text-orange-200">
          {actionMessage}
        </div>
      ) : null}

      <div className="mx-auto grid max-w-3xl gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <Card className="rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,#101114_0%,#09090b_100%)] py-0 text-white ring-0">
          <CardHeader className="gap-3 border-b border-white/8 px-5 py-5 sm:px-6">
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Free</div>
            <div>
              <CardTitle className="text-xl font-bold">Basic access</CardTitle>
              <CardDescription className="mt-1 text-sm text-muted-foreground">
                Good for browsing and saving items.
              </CardDescription>
            </div>
            <p className="text-3xl font-bold">
              $0 <span className="text-sm font-normal text-muted-foreground">/month</span>
            </p>
          </CardHeader>

          <CardContent className="px-5 py-5 sm:px-6">
            <FeatureList features={freeFeatures} iconClassName="text-green-400" />
          </CardContent>
        </Card>

        <Card className="rounded-[28px] border border-orange-500/20 bg-[linear-gradient(180deg,#1b1209_0%,#0a0a0c_100%)] py-0 text-white ring-0 shadow-[0_20px_80px_rgba(249,115,22,0.12)]">
          <CardHeader className="gap-4 border-b border-orange-500/15 px-5 py-5 sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-orange-200">
                <Crown className="h-3.5 w-3.5 text-orange-300" />
                PRO
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-xs text-orange-200">
                <TicketPercent className="h-3.5 w-3.5 text-orange-300" />
                {activePlan.note}
              </div>
            </div>

            <div>
              <CardTitle className="text-2xl font-bold">Unlock the paid tools</CardTitle>
              <CardDescription className="mt-1 text-sm text-orange-50/70">
                AI Search helps you describe what you need in plain language. Detailed Compare lets you line up tools side by side before you pick one.
              </CardDescription>
            </div>

            <p className="text-4xl font-bold tracking-tight">
              {activePlan.price} <span className="text-base font-normal text-orange-50/65">{activePlan.period}</span>
            </p>
          </CardHeader>

          <CardContent className="space-y-5 px-5 py-5 sm:px-6">
            <FeatureList features={proFeatures} iconClassName="text-orange-300" />

            {loading ? (
              <div className="rounded-2xl border border-orange-500/20 bg-orange-500/10 px-4 py-4 text-orange-200">
                <div className="flex items-center justify-center gap-2 text-sm">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking account status...
                </div>
                <div className="mt-3 space-y-1 text-xs text-orange-50/70">
                  {loadingDetails.map((detail) => (
                    <p key={detail}>{detail}</p>
                  ))}
                </div>
              </div>
            ) : displayIsPro && displayHasBillingPortal ? (
              <Button
                type="button"
                size="lg"
                onClick={handlePortal}
                disabled={portalLoading}
                className="h-12 w-full rounded-2xl bg-white text-black hover:bg-orange-50"
              >
                {portalLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ExternalLink className="h-4 w-4" />}
                Manage subscription
              </Button>
            ) : displayIsPro ? (
              <div className="rounded-2xl border border-orange-500/20 bg-orange-500/10 px-4 py-3 text-sm text-orange-100">
                {promoStatusMessage ?? "PRO access is active on this account."}
              </div>
            ) : !displayIsAuthenticated ? (
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-center text-sm text-muted-foreground">
                Sign in to subscribe
              </div>
            ) : (
              <Button
                type="button"
                size="lg"
                onClick={handleCheckout}
                disabled={checkoutLoading}
                className="h-12 w-full rounded-2xl bg-orange-500 text-white hover:bg-orange-600"
              >
                {checkoutLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Crown className="h-4 w-4" />}
                Start 7-Day Free Trial
              </Button>
            )}

            <div className="rounded-2xl border border-white/8 bg-black/20 p-3">
              <label htmlFor={redeemInputId} className="mb-2 block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Redeem code
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  id={redeemInputId}
                  value={redeemCode}
                  onChange={(event) => setRedeemCode(event.target.value.toUpperCase())}
                  placeholder="ENTER-CODE"
                  className="h-11 rounded-2xl border-white/10 bg-black/20 px-4 text-sm uppercase tracking-[0.18em] placeholder:text-muted-foreground/70"
                />
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={handleRedeem}
                  disabled={!displayIsAuthenticated || !redeemCode.trim() || redeemLoading || displayIsPro}
                  className="h-11 rounded-2xl border-white/10 bg-white/5 px-5 text-white hover:bg-white/10"
                >
                  {redeemLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Apply
                </Button>
              </div>
              {!displayIsAuthenticated ? (
                <p className="mt-2 text-xs text-muted-foreground">Sign in to redeem a promo code.</p>
              ) : null}
            </div>
          </CardContent>

          <CardFooter className="border-t border-orange-500/15 bg-orange-500/[0.04] px-5 py-4 sm:px-6">
            <p className="text-xs text-orange-50/65">Yearly includes 2 months free. Billing starts after the 7-day trial.</p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
