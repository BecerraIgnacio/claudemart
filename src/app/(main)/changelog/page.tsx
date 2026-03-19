import type { Metadata } from "next"
import { CHANGELOG } from "@/lib/changelog"
import { MarkdownRenderer } from "@/components/markdown-renderer"

export const metadata: Metadata = {
  title: "Changelog | Claudemart",
  description: "See what's new in the Claude Code Marketplace",
}

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString))
}

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">Changelog</h1>
      <p className="text-muted-foreground mb-10">
        What&apos;s new and improved in Claudemart.
      </p>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />

        <div className="space-y-10">
          {CHANGELOG.map((entry) => (
            <div key={entry.version} className="relative pl-8">
              {/* Dot */}
              <div className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-orange-500 bg-background" />

              {/* Date + version */}
              <div className="flex items-center gap-3 mb-3">
                <time className="text-sm text-muted-foreground">
                  {formatDate(entry.date)}
                </time>
                <span className="inline-flex items-center rounded-full bg-orange-500/10 px-2.5 py-0.5 text-xs font-medium text-orange-400">
                  v{entry.version}
                </span>
              </div>

              {/* Card */}
              <div
                className="rounded-2xl p-6"
                style={{
                  background: "linear-gradient(180deg, #0f0f11, #0a0a0c)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  boxShadow: "0 0 0 1px rgba(255,255,255,0.03), 0 8px 24px rgba(0,0,0,0.6)",
                }}
              >
                <h2 className="text-lg font-semibold text-card-foreground mb-3">
                  {entry.title}
                </h2>
                <MarkdownRenderer content={entry.content} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
