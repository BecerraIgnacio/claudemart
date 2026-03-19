"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import { AuthButton } from "@/components/auth-button"
import { StackDrawer } from "@/components/stack-drawer"
import { UserMenu } from "@/components/user-menu"
import { Skeleton } from "@/components/ui/skeleton"
import { useUser } from "@/lib/hooks/use-user"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/browse", label: "Browse" },
  { href: "/bundles", label: "Bundles" },
  { href: "/ai-search", label: "AI Search" },
  { href: "/pricing", label: "PRO" },
]

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === href
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export function MainNav() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, loading } = useUser()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""

    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const handleSignOut = async () => {
    setSigningOut(true)

    try {
      const res = await fetch('/api/auth/signout', { method: 'POST' })
      if (res.ok) {
        router.refresh()
        window.location.assign('/')
      }
    } finally {
      setSigningOut(false)
      setMobileOpen(false)
    }
  }

  return (
    <nav className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <Image src="/logo.svg" alt="claudemart logo" width={32} height={32} className="rounded-lg" />
          <span className="truncate text-base font-bold sm:text-lg">
            <span className="text-orange-500">Claude</span>
            <span className="text-foreground">mart</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-foreground",
                item.href === "/ai-search" ? "hover:text-orange-400" : undefined,
                isActive(pathname, item.href) && item.href !== "/ai-search" ? "text-foreground" : undefined,
                isActive(pathname, item.href) && item.href === "/ai-search" ? "text-orange-400" : undefined
              )}
            >
              {item.label}
            </Link>
          ))}
          <StackDrawer />
          {loading ? (
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          ) : user ? (
            <UserMenu user={user} />
          ) : (
            <AuthButton />
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <StackDrawer />
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-foreground transition-colors hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="fixed inset-0 top-[65px] z-20 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          />

          <div
            id="mobile-nav-panel"
            className="absolute inset-x-0 top-full z-30 border-b border-white/8 bg-background/95 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-4 px-4 py-4 sm:px-6">
              <div className="grid gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm font-medium transition-colors hover:border-white/15 hover:bg-white/[0.06]",
                      isActive(pathname, item.href) ? "text-foreground" : "text-muted-foreground",
                      isActive(pathname, item.href) && item.href === "/ai-search" ? "text-orange-400" : undefined
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {loading ? (
                <div className="rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,#121316_0%,#0a0a0c_100%)] p-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-32" />
                    </div>
                  </div>
                </div>
              ) : user ? (
                <div className="rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,#121316_0%,#0a0a0c_100%)] p-4 text-white">
                  <div className="flex items-center gap-3">
                    <Image
                      src={user.avatar_url}
                      alt={user.display_name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{user.display_name}</p>
                      <p className="truncate text-xs text-muted-foreground">@{user.username}</p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-2">
                    <Link
                      href={`/profile/${user.username}`}
                      className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
                    >
                      Profile
                    </Link>
                    <Link
                      href="/dashboard"
                      className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/publish"
                      className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
                    >
                      Publish
                    </Link>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-left text-sm text-red-300 transition-colors hover:bg-red-500/15 disabled:opacity-60"
                    >
                      {signingOut ? "Signing out..." : "Sign out"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,#121316_0%,#0a0a0c_100%)] p-4">
                  <p className="mb-3 text-sm text-muted-foreground">
                    Sign in to save your stack, publish items, and manage your profile.
                  </p>
                  <AuthButton />
                </div>
              )}
            </div>
          </div>
        </>
      ) : null}
    </nav>
  )
}
