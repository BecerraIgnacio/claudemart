import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { createServerSupabaseClient } from "@/lib/supabase/server"
import { getUserByUsername } from "@/lib/supabase/queries/users"
import { getItemsByAuthor } from "@/lib/supabase/queries/items"
import { getUserVotesForItems } from "@/lib/supabase/queries/votes"
import { ProfileHeader } from "@/components/profile-header"
import { ProfileItems } from "@/components/profile-items"

type Props = {
  params: Promise<{ username: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params
  const client = await createServerSupabaseClient()
  const user = await getUserByUsername(client, username)

  if (!user) {
    return { title: "User not found — Claude Code Marketplace" }
  }

  return {
    title: `${user.display_name || user.username} — Claude Code Marketplace`,
    description: user.bio || `Check out ${user.display_name || user.username}'s extensions on Claude Code Marketplace.`,
  }
}

export default async function ProfilePage({ params }: Props) {
  const { username } = await params
  const client = await createServerSupabaseClient()
  const user = await getUserByUsername(client, username)

  if (!user) notFound()

  const items = await getItemsByAuthor(client, user.id)
  const totalVotes = items.reduce((sum, item) => sum + item.vote_count, 0)

  const { data: { user: authUser } } = await client.auth.getUser()
  const isOwner = authUser?.id === user.id

  let userVotes: Map<string, 1 | -1> | undefined
  if (authUser && items.length > 0) {
    userVotes = await getUserVotesForItems(
      client,
      authUser.id,
      items.map((item) => item.id)
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <ProfileHeader
        user={user}
        totalVotes={totalVotes}
        itemCount={items.length}
        isOwner={isOwner}
      />
      <ProfileItems items={items} userVotes={userVotes} />
    </div>
  )
}
