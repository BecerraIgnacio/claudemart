# Project Overview

## Problem

The `wshobson/agents` repository contains 72 plugins, 112+ agents, and 146+ skills for Claude Code. Discovering what's available requires manually browsing GitHub directories, reading markdown files, and cross-referencing the marketplace.json.

This is painful because:

- **No search** — you can't filter by category, language, or use case
- **No relationships** — you can't see which agents belong to which plugin
- **No install workflow** — choosing multiple plugins means writing commands by hand
- **No overview** — there's no way to see the full catalog at a glance

## Solution

A web-based capability catalog that:

1. **Parses** the repository into a structured `catalog.json`
2. **Presents** plugins, agents, skills, and commands in a searchable UI
3. **Shows relationships** — plugin → agents, skills, commands
4. **Supports a cart** — select plugins, generate an install script
5. **Generates scripts** like:
   ```
   /plugin marketplace add wshobson/agents
   /plugin install backend-development@claude-code-workflows
   /plugin install javascript-typescript@claude-code-workflows
   ```

## Why Not Just Use GitHub?

| Need | GitHub | This Tool |
|------|--------|-----------|
| Browse all plugins | Scroll folder list | Filterable grid with categories |
| See what a plugin contains | Click into 3+ subdirs | Single detail page |
| Search by use case | Not possible | Full-text + category search |
| Pick multiple plugins | Manual | Cart with script generation |
| Understand relationships | Read each file | Visual hierarchy |

## Target Users

- Developers evaluating Claude Code plugins
- Teams selecting plugins for their workflow
- Anyone exploring what `wshobson/agents` offers

## Workflow

```
User visits site
  → Browses / searches catalog
  → Clicks plugin for details (agents, skills, commands)
  → Adds plugins to cart
  → Generates install script
  → Copies script to terminal
```
