# Claude Code Marketplace

A community-driven marketplace where developers publish, discover, and install **agents, skills, plugins, and packs** for Claude Code. Think npm meets Product Hunt — publishing is as simple as linking a GitHub repo, and users vote to surface the best tools.

## How It Works

### Publishing

1. Link your GitHub repo to the marketplace
2. Your repo follows a standard structure with a `marketplace.json` manifest so the marketplace can extract metadata (name, description, icon, type, files)
3. The marketplace validates and publishes your item
4. Updates flow automatically when you push to your repo

### Discovery

- Browse and search by name, description, or tags
- Sort by votes, installs, or recency
- See cards with icon, name, description, and vote count
- Click to read full details, check the repo, and see install stats

### Bundles

- Create curated collections of marketplace items
- Group multiple agents/skills/plugins into a single installable unit
- Bundles can include items from different creators
- Example: "Full-Stack Dev Bundle" = deployment-engineer + test-automator + fastapi-pro + typescript-pro

### Installation

- Pick individual items or a bundle
- The marketplace generates install commands or a one-click install flow
- Items get installed into Claude Code via the plugin system

## Features

- **GitHub OAuth login** — no account needed for browsing, required for voting, reviewing, and publishing
- **Ratings & reviews** — upvote/downvote and leave text reviews
- **Creator profiles** — see all published items, total upvotes, linked GitHub profile
- **Follow creators** — get notified when they publish new tools
- **Categories & tags** — filter by testing, deployment, python, frontend, etc.
- **Creator analytics** — install counts, vote trends, and more

## Tech Stack

- **Framework:** Next.js (App Router)
- **Database:** Supabase (PostgreSQL + Auth + RLS)
- **Styling:** Tailwind CSS
- **Hosting:** Vercel

## Development

```bash
npm install
npm run dev
```

## License

MIT
