import type { Metadata } from "next"
import { Sparkles } from "lucide-react"
import { AiSearchForm } from "@/components/ai-search-form"
import { ProGate } from "@/components/pro-gate"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { isUserPro } from "@/lib/supabase/queries/subscriptions"

export const metadata: Metadata = {
  title: "AI Search — Claude Code Marketplace",
  description: "Describe what you're building and get a personalized stack recommendation",
}

export default async function AiSearchPage() {
  const client = await createServerSupabaseClient()
  const { data: { user: authUser } } = await client.auth.getUser()
  const pro = authUser ? await isUserPro(client, authUser.id) : false

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="h-6 w-6 text-orange-400" />
          <h1 className="text-2xl font-bold">AI Search</h1>
          <span className="rounded-full bg-orange-500/10 px-2.5 py-0.5 text-xs font-medium text-orange-400">
            PRO
          </span>
        </div>
        <p className="text-muted-foreground">
          Describe what you&apos;re building and we&apos;ll recommend the perfect stack of agents, skills, and plugins.
        </p>
      </div>

      <ProGate feature="AI Search" initialIsPro={pro}>
        <AiSearchForm />
      </ProGate>
    </div>
  )
}
