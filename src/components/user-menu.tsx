'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { User } from '@/types'

export function UserMenu({ user }: { user: User }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  async function handleSignOut() {
    const res = await fetch('/api/auth/signout', { method: 'POST' })
    if (res.ok) {
      router.refresh()
      window.location.assign('/')
    }
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full hover:ring-2 hover:ring-primary/50 transition-all"
      >
        <Image
          src={user.avatar_url}
          alt={user.display_name}
          width={32}
          height={32}
          className="rounded-full"
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-lg border border-border bg-background shadow-lg py-1 z-50">
          <div className="px-4 py-2 border-b border-border">
            <p className="text-sm font-medium truncate">{user.display_name}</p>
            <p className="text-xs text-muted-foreground truncate">@{user.username}</p>
          </div>
          <Link
            href={`/profile/${user.username}`}
            onClick={() => setOpen(false)}
            className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
          >
            Profile
          </Link>
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/publish"
            onClick={() => setOpen(false)}
            className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
          >
            Publish
          </Link>
          <button
            onClick={handleSignOut}
            className="block w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors text-red-400"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
