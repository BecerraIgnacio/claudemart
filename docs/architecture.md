# Architecture

## System Overview

```
GitHub Repo (wshobson/agents)
        │
        ▼
  Parser / Indexer  (Node.js script)
        │
        ▼
   catalog.json     (static data file)
        │
        ▼
    Next.js App     (static site)
    ┌───────────────────────┐
    │  Explorer (grid/list) │
    │  Plugin Detail Page   │
    │  Cart + Script Gen    │
    │  Search / Filters     │
    └───────────────────────┘
```

## Two Independent Systems

### 1. Parser/Indexer

- **Input**: cloned repo or GitHub API
- **Output**: `catalog.json`
- **Runs**: offline, on-demand, or in CI
- **Does NOT** serve the web app

Reads:
- `.claude-plugin/marketplace.json` — plugin metadata
- `plugins/<name>/agents/*.md` — agent definitions
- `plugins/<name>/skills/**/*.md` — skill definitions (may be nested in subdirs)
- `plugins/<name>/commands/*.md` — command definitions
- `plugins/<name>/.claude-plugin/` — plugin-level config

### 2. Web UI

- **Input**: `catalog.json` (imported at build time)
- **Output**: static HTML/JS
- **Has NO** runtime dependency on the repo or parser

## Entity Model

Four entity types, all derived from the source repo:

| Entity | Source Location | Key Fields |
|--------|----------------|------------|
| Plugin | marketplace.json + plugin dir | name, description, version, category, author, license |
| Agent | `plugins/<name>/agents/*.md` | name, plugin, model tier, description |
| Skill | `plugins/<name>/skills/**/*.md` | name, plugin, description, triggers |
| Command | `plugins/<name>/commands/*.md` | name, plugin, description |

See `reference/data-model.md` for full schema.

## Data Flow

1. Parser clones or fetches the repo
2. Reads marketplace.json for plugin list
3. For each plugin, scans agents/, skills/, commands/ dirs
4. Parses markdown frontmatter for metadata
5. Assembles full catalog with relationships
6. Writes `catalog.json`
7. Next.js imports catalog.json at build time
8. Pages are statically generated

## Key Decisions

- **Static generation** — no API server needed; deploy anywhere
- **Single JSON file** — simple, portable, version-controllable
- **Parser is separate** — can be run independently, output can be cached
- **No database** — catalog.json is small enough to load fully
- **localStorage cart** — no auth complexity for MVP

## Page Structure

| Page | Data Source | Purpose |
|------|------------|---------|
| `/` | catalog.json (all plugins) | Explorer grid with search/filter |
| `/plugin/[name]` | catalog.json (single plugin) | Detail page with agents, skills, commands |
| `/cart` | localStorage + catalog.json | Selected plugins + script generator |

## Categories

From marketplace.json, plugins are grouped into categories:
development, workflows, testing, utilities, ai-ml, data, operations, infrastructure, performance, quality, modernization, database, security, api, marketing, documentation, business, blockchain, finance, payments, gaming, accessibility, languages
