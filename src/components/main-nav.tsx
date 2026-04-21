"use client"

import Link from "next/link"
import { AuthButton } from "@/components/auth-button"
import { StackDrawer } from "@/components/stack-drawer"
import { UserMenu } from "@/components/user-menu"
import { Skeleton } from "@/components/ui/skeleton"
import { useUser } from "@/lib/hooks/use-user"
import { Database } from "@/lib/supabase/database.types"

type Profile = Database["public"]["Tables"]["profiles"]["Row"]

export function MainNav({ initialProfile }: { initialProfile: Profile | null }) {
  const { user, loading } = useUser()

  return (
    <header className="flex justify-between items-center px-6 lg:px-10 h-16 w-full fixed top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-white/10 font-headline tracking-tight cyan-glow select-none">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-xl lg:text-2xl font-bold bg-gradient-to-br from-cyan-300 to-cyan-500 bg-clip-text text-transparent transition-opacity hover:opacity-80">
          Neural Marketplace
        </Link>
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/docs" className="text-slate-400 font-medium hover:text-primary transition-colors duration-200 font-body text-sm">Docs</Link>
          <Link href="/api" className="text-slate-400 font-medium hover:text-primary transition-colors duration-200 font-body text-sm">API</Link>
          <Link href="/changelog" className="text-slate-400 font-medium hover:text-primary transition-colors duration-200 font-body text-sm">Changelog</Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden lg:flex relative group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
          <input 
            className="bg-surface-container-lowest border-none border-b border-outline-variant/15 text-sm rounded-lg pl-10 pr-4 py-2 w-64 focus:ring-0 focus:border-primary transition-all text-on-surface placeholder:text-on-surface-variant font-body" 
            placeholder="Search nodes..." 
            type="text"
          />
        </div>
        
        <StackDrawer />

        <button className="hidden sm:block p-2 text-slate-400 hover:text-primary scale-95 active:scale-90 transition-transform">
          <span className="material-symbols-outlined">notifications</span>
        </button>

        {loading ? (
          <Skeleton className="w-8 h-8 rounded-lg" />
        ) : user ? (
          <UserMenu user={user} />
        ) : (
          <AuthButton />
        )}
      </div>
    </header>
  )
}

