'use client'

import { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { usePathname, useSearchParams } from 'next/navigation'
import { startGitHubSignIn } from '@/lib/auth/start-github-sign-in'
import { useUser } from '@/lib/hooks/use-user'

type Props = {
  itemId: string
  initialCount: number
  initialUserVote: 1 | -1 | null
}

export function VoteButtons({ itemId, initialCount, initialUserVote }: Props) {
  const { isAuthenticated } = useUser()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [count, setCount] = useState(initialCount)
  const [userVote, setUserVote] = useState<1 | -1 | null>(initialUserVote)

  async function handleVote(direction: 1 | -1, e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()

    if (!isAuthenticated) {
      const query = searchParams.toString()
      const next = `${pathname}${query ? `?${query}` : ''}`
      await startGitHubSignIn(next)
      return
    }

    const isToggle = userVote === direction
    const prevCount = count
    const prevVote = userVote

    if (isToggle) {
      setCount(count - direction)
      setUserVote(null)
    } else {
      const delta = userVote ? direction - userVote : direction
      setCount(count + delta)
      setUserVote(direction)
    }

    try {
      const res = isToggle
        ? await fetch('/api/votes', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ item_id: itemId }),
          })
        : await fetch('/api/votes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ item_id: itemId, value: direction }),
          })

      if (!res.ok) {
        setCount(prevCount)
        setUserVote(prevVote)
        return
      }

      const data = await res.json()
      setCount(data.vote_count)
    } catch {
      setCount(prevCount)
      setUserVote(prevVote)
    }
  }

  return (
    <div className="flex items-center gap-0.5" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={(e) => handleVote(1, e)}
        className={`rounded p-0.5 transition-colors hover:bg-white/10 ${
          userVote === 1 ? 'text-orange-400' : 'text-muted-foreground'
        }`}
        aria-label="Upvote"
      >
        <ChevronUp className="h-4 w-4" />
      </button>
      <span className={`text-sm font-medium min-w-[1.5rem] text-center ${
        userVote === 1
          ? 'text-orange-400'
          : userVote === -1
            ? 'text-red-400'
            : 'text-card-foreground'
      }`}>
        {count}
      </span>
      <button
        onClick={(e) => handleVote(-1, e)}
        className={`rounded p-0.5 transition-colors hover:bg-white/10 ${
          userVote === -1 ? 'text-red-400' : 'text-muted-foreground'
        }`}
        aria-label="Downvote"
      >
        <ChevronDown className="h-4 w-4" />
      </button>
    </div>
  )
}
