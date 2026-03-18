import Image from "next/image"
import { Globe, Github, Package, ArrowUp } from "lucide-react"
import type { User } from "@/types"
import { EditProfileForm } from "@/components/edit-profile-form"

export function ProfileHeader({
  user,
  totalVotes,
  itemCount,
  isOwner,
}: {
  user: User
  totalVotes: number
  itemCount: number
  isOwner: boolean
}) {
  return (
    <div
      className="rounded-2xl p-8"
      style={{
        background: "linear-gradient(180deg, #131316, #0a0a0c)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow:
          "0 0 0 1px rgba(249,115,22,0.1), 0 40px 80px rgba(0,0,0,0.9), 0 0 60px rgba(249,115,22,0.05)",
      }}
    >
      <div className="flex items-start gap-6">
        <Image
          src={user.avatar_url}
          alt={user.display_name || user.username}
          width={96}
          height={96}
          className="rounded-full shrink-0"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-card-foreground">
              {user.display_name || user.username}
            </h1>
            {isOwner && <EditProfileForm user={user} />}
          </div>
          <p className="text-sm text-muted-foreground mt-1">@{user.username}</p>

          {user.bio && (
            <p className="text-sm text-card-foreground/80 mt-3">{user.bio}</p>
          )}

          {/* Links */}
          <div className="flex items-center gap-4 mt-4">
            {user.website_url && (
              <a
                href={user.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span>Website</span>
              </a>
            )}
            <a
              href={user.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border/50">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Package className="h-4 w-4 text-orange-500" />
              <span className="font-medium text-card-foreground">{itemCount}</span>
              <span>{itemCount === 1 ? "extension" : "extensions"}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <ArrowUp className="h-4 w-4 text-orange-500" />
              <span className="font-medium text-card-foreground">{totalVotes}</span>
              <span>{totalVotes === 1 ? "vote" : "votes"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
