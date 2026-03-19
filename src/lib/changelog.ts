export type ChangelogEntry = {
  date: string
  version: string
  title: string
  content: string
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-03-19",
    version: "0.3.0",
    title: "Enhanced Bundles, Timeline & Changelog",
    content: `- **Enhanced Bundles**: Bundles now support tags for better categorization, show a type breakdown (agents, skills, plugins, packs), and have search + tag filtering on the browse page.
- **Timeline**: New timeline page showing community growth with an interactive chart of items published over time.
- **Changelog**: You're looking at it! A public changelog to track platform updates.`,
  },
  {
    date: "2026-03-15",
    version: "0.2.0",
    title: "Bundles, Comments & Profiles",
    content: `- **Bundles**: Create and browse curated collections of items with one-click install.
- **Comments**: Leave comments on items to share feedback and tips.
- **Profiles**: Public user profiles showing published items and stats.
- **Voting**: Upvote and downvote items to surface the best content.`,
  },
  {
    date: "2026-03-10",
    version: "0.1.0",
    title: "Initial Launch",
    content: `- **Marketplace**: Browse, search, and filter agents, skills, plugins, and packs.
- **Publishing**: Submit items via GitHub repo URL with automatic metadata extraction.
- **Install commands**: One-click copy for install commands.
- **GitHub auth**: Sign in with GitHub to publish and interact.`,
  },
]
