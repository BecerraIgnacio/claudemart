"use client"

import { useState } from "react"
import { Check, Crown, ExternalLink, Loader2 } from "lucide-react"
import { useUser } from "@/lib/hooks/use-user"
import { usePro } from "@/lib/hooks/use-pro"

const freeFeatures = [
  "Browse all agents, skills & plugins",
  "Build your stack & copy commands",
  "Create and share bundles",
  "Vote and comment",
  "Publish your own items",
]

const proFeatures = [
  "Everything in Free",
  "AI Search — describe what you're building",
  "Compare items side by side",
  "Priority support",
]

export function PricingCards() {
  const { user, loading: userLoading } = useUser()
  const { isPro, loading: proLoading } = usePro()
  const [yearly, setYearly] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [portalLoading, setPortalLoading] = useState(false)

  const loading = userLoading || proLoading

  const handleCheckout = async () => {
    setCheckoutLoading(true)
    try {
      const res = await fetch("/api/lemonsqueezy/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: yearly ? "yearly" : "monthly" }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      }
    } catch {
      setCheckoutLoading(false)
    }
  }

  const handlePortal = async () => {
    setPortalLoading(true)
    try {
      const res = await fetch("/api/lemonsqueezy/portal", { method: "POST" })
      const data = await res.json()
      if (data.url) {
        window.open(data.url, "_blank")
      }
    } catch {
      /* ignore */
    } finally {
      setPortalLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-3">
        <span className={`text-sm ${!yearly ? "text-white" : "text-muted-foreground"}`}>Monthly</span>
        <button
          onClick={() => setYearly(!yearly)}
          className="relative h-7 w-12 rounded-full bg-white/10 transition-colors"
          aria-label="Toggle billing period"
        >
          <span
            className={`absolute top-0.5 h-6 w-6 rounded-full bg-orange-500 transition-transform ${
              yearly ? "translate-x-5" : "translate-x-0.5"
            }`}
          />
        </button>
        <span className={`text-sm ${yearly ? "text-white" : "text-muted-foreground"}`}>
          Yearly <span className="text-orange-400 text-xs font-medium">Save 54%</span>
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
        {/* Free */}
        <div
          className="rounded-2xl p-6"
          style={{
            background: "linear-gradient(180deg, #0f0f11, #0a0a0c)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <h3 className="text-lg font-bold mb-1">Free</h3>
          <p className="text-3xl font-bold mb-1">
            $0 <span className="text-sm font-normal text-muted-foreground">/month</span>
          </p>
          <p className="text-sm text-muted-foreground mb-6">Get started with the essentials</p>

          <ul className="space-y-3 mb-8">
            {freeFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm">
                <Check className="h-4 w-4 shrink-0 mt-0.5 text-green-400" />
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-lg border border-border px-4 py-2.5 text-center text-sm text-muted-foreground">
            Current plan
          </div>
        </div>

        {/* PRO */}
        <div
          className="rounded-2xl p-6 relative overflow-hidden"
          style={{
            background: "linear-gradient(180deg, #1a1209, #0a0a0c)",
            border: "1px solid rgba(251,146,60,0.2)",
            boxShadow: "0 0 60px rgba(251,146,60,0.05)",
          }}
        >
          <div className="absolute top-4 right-4">
            <Crown className="h-5 w-5 text-orange-400" />
          </div>

          <h3 className="text-lg font-bold mb-1">PRO</h3>
          <p className="text-3xl font-bold mb-1">
            {yearly ? "$50" : "$9"}{" "}
            <span className="text-sm font-normal text-muted-foreground">
              /{yearly ? "year" : "month"}
            </span>
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            {yearly ? "Best value — two months free" : "Unlock the full marketplace experience"}
          </p>

          <ul className="space-y-3 mb-8">
            {proFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm">
                <Check className="h-4 w-4 shrink-0 mt-0.5 text-orange-400" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {loading ? (
            <div className="rounded-lg bg-orange-500/20 px-4 py-2.5 text-center">
              <Loader2 className="h-4 w-4 animate-spin mx-auto text-orange-400" />
            </div>
          ) : isPro ? (
            <button
              onClick={handlePortal}
              disabled={portalLoading}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/10 px-4 py-2.5 text-sm font-medium text-orange-400 transition-colors hover:bg-orange-500/20"
            >
              {portalLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ExternalLink className="h-4 w-4" />
              )}
              Manage Subscription
            </button>
          ) : !user ? (
            <div className="rounded-lg border border-border px-4 py-2.5 text-center text-sm text-muted-foreground">
              Sign in to subscribe
            </div>
          ) : (
            <button
              onClick={handleCheckout}
              disabled={checkoutLoading}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-orange-600 disabled:opacity-50"
            >
              {checkoutLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Crown className="h-4 w-4" />
              )}
              Start 7-Day Free Trial
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
