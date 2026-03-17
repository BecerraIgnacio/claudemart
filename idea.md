# Claude Code Marketplace

## Core Concept

A community-driven marketplace where developers publish, discover, and install **agents, skills, plugins, and packs** for Claude Code. Think npm meets Product Hunt — publishing is as simple as linking a GitHub repo, and users vote to surface the best tools.

---

## How It Works

### Publishing (Seller/Creator Side)

1. Creator links their GitHub repo to the marketplace website
2. The repo follows a **standard structure** so the marketplace can extract:
   - **Image/icon** — displayed in listings
   - **Name** — short, unique identifier
   - **Brief description** — one-liner shown in search results and cards
   - **Long description** — expanded view with usage examples, screenshots, etc.
   - **Type** — agent, skill, plugin, or pack
   - **The actual files** — the plugin/agent/skill definition files
3. The marketplace validates the repo against the standard and publishes it
4. Updates flow automatically when the creator pushes to their repo

### Discovery (User Side)

1. Browse/search the marketplace website
2. See cards with image, name, brief description, upvote/downvote count
3. Click to expand and read the full description, see the repo, check install count
4. Upvote or downvote based on quality/usefulness

### Bundles

1. Users can **create bundles** — curated collections of marketplace items
2. A bundle groups multiple agents/skills/plugins into a single installable unit
3. Bundles are also shareable and voteable on the marketplace
4. Example: "Full-Stack Dev Bundle" = deployment-engineer + test-automator + fastapi-pro + typescript-pro

### Installation

1. User picks individual items or a bundle
2. The marketplace generates the install commands or a one-click install flow
3. Items get installed into Claude Code via the plugin system

---

## Open Questions

### Product & Scope

- Q1: Is this a **web app only**, or should there also be a **CLI component** (e.g., `ccmarket install <package>`) that integrates directly into Claude Code?
web app for now, cli beats the purpose i think
- Q2: Do you envision **monetization** for creators (paid plugins, tips, sponsorship) or is everything free/open-source?
there should be a way to earn money so the website is online, maybe get a sponsor or ads, or a patreon
- Q3: Should bundles be **public only**, or can users have **private bundles** (personal setups they don't share)?
public only for now
- Q4: Who is the target audience at launch — Claude Code power users, or also people new to Claude Code looking for a starting setup?
i think the actual way of getting this solutions from github is not very user friendly so this may be a good solution for people who arent that tech savvy, but also for power users who want to share their solutions with the community
### Repo Standard

- Q5: What should the **standard repo structure** look like exactly? A `marketplace.json` / `marketplace.yaml` manifest at the root? Or infer metadata from existing files like `package.json` or the plugin's own config?
id like it look like an actual marketplace, so the repo should have a standard structure that the marketplace can understand, maybe a marketplace.json file at the root
- Q6: Should the image/icon be required or optional (with a default placeholder)?
required, maybe a default placeholder
- Q7: Should repos support **multiple items** (e.g., a single repo with 3 agents and 2 skills) or should it be **one repo = one item**?
the idea would be one repo = one item, and bundles are the one that gather more than 1 thing
- Q8: How do you handle **versioning**? Pin to a git tag/release, or always pull latest from main?
i dont know what could be a good approach give me some ideas
### Quality & Trust

- Q9: Is voting the **only** quality signal, or should there also be **editorial curation**, verified badges, or automated quality checks (e.g., lint the plugin structure, check for security issues)?
i think this can be like an actual marketplace such as amazon or mercadolibre, the item should have ratings, the creator also can, maybe gamification with levels, points, etc
- Q10: How do you handle **malicious plugins**? Plugins can include shell hooks — any sandboxing, review process, or trust levels?
thats a problem ive been thinking about and dont know how to handle, any idea is welcome
- Q11: Should there be **categories/tags** (e.g., "testing", "deployment", "python", "frontend") for filtering?
yes, definitely, list of tags
- Q12: Should users be able to leave **text reviews/comments** or just vote?
yes, text reviews and comments

### User Accounts & Social

- Q13: Do users need accounts? GitHub OAuth login?
yes, github oauth login, no login required for browsing, but required for voting, reviewing, creating bundles, etc
- Q14: Should creators have **profiles** showing all their published items, total upvotes, etc.?
yes, profiles with all their published items, total upvotes, etc, it can redirect to their github profile
- Q15: Is there a concept of **"following"** a creator to get notified of new tools?
yes, i think is something that makes the app more social

### Technical

- Q16: What's the **tech stack** you want to use? (Frontend framework, backend, database, hosting)
dont really know, i want something that can scale, i was thinking on using nextjs for the frontend and backend, and postgres for the database, but im open to suggestions
- Q17: Should the marketplace **host/mirror** the plugin files, or always pull from the creator's GitHub repo at install time?
i think it should pull from the creator's github repo at install time
- Q18: How should **search** work? Simple text match, or weighted by votes/installs/recency?
like a marketplace, search by name, description, tags, etc, also sort by votes, installs, recency, etc

- Q19: Do you want **analytics** for creators (install counts, vote trends, etc.)?
yes

### Bundles Deep Dive

- Q20: Can bundles include items from **different creators**, or only your own?
yes
- Q21: Can bundles have **ordering or dependency info** (install A before B)?
not sure
- Q22: Should bundles show a **diff** of what you already have installed vs. what's new?
not sure

---

## What I Need From You

Pick through the questions above and tell me:
1. Which ones you have strong opinions on already
2. Which ones you want to brainstorm together
3. Any ideas or constraints I haven't captured yet
