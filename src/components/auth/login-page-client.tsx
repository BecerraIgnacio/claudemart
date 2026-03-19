'use client'

import { Github } from 'lucide-react'
import { startGitHubSignIn } from '@/lib/auth/start-github-sign-in'

type Props = {
  nextPath: string
  initialError?: string | null
}

export function LoginPageClient({ nextPath, initialError = null }: Props) {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-140px)] max-w-xl items-center justify-center px-4 py-12">
      <div className="w-full rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,#111216_0%,#09090b_100%)] p-8 text-center text-white shadow-[0_24px_90px_rgba(0,0,0,0.35)]">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-300">
          <Github className="h-6 w-6" />
        </div>

        <h1 className="text-2xl font-bold">Sign in with GitHub</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          We use GitHub to create your Claudemart account and send you back to where you left off.
        </p>

        {initialError ? (
          <div className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {initialError}
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => {
            void startGitHubSignIn(nextPath)
          }}
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 text-sm font-medium text-white transition-colors hover:bg-orange-600"
        >
          <Github className="h-4 w-4" />
          Continue with GitHub
        </button>
      </div>
    </main>
  )
}
