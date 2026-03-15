# Marketplace Explorer — Claude Code Project Rules

## Project Purpose

Web-based capability catalog for the `wshobson/agents` Claude Code plugin repository.
Users discover plugins, agents, skills, and commands — then generate install scripts.

## Source Repository

- URL: https://github.com/wshobson/agents
- Package name: `claude-code-workflows`
- Owner: Seth Hobson (wshobson)
- 72 plugins, 112+ agents, 146+ skills, organized into 23+ categories

## Architecture Principles

1. **Parser/Indexer separate from UI** — parser reads the repo and outputs `catalog.json`; UI consumes that file
2. **No database** — `catalog.json` is the single data source for the web app
3. **Static-first** — Next.js with static generation; no server-side runtime needed for MVP
4. **Cart in localStorage** — no auth, no backend state

## Stack (MVP)

- Next.js (App Router)
- Tailwind CSS
- Node.js parser (reads repo → produces catalog.json)
- localStorage for cart persistence

## Modular Context Rules

These rules exist to prevent token exhaustion in agentic coding sessions.

### DO

- Keep top-level docs under 100 lines
- Split details into focused files inside `/docs`, `/plans`, `/prompts`, `/reference`
- Load only files needed for the active phase
- Use `/plans/phase-N.md` for the current phase only
- Use `/prompts/phase-N.txt` to start a phase in a fresh chat

### DO NOT

- Create monolithic plan/spec/design files
- Read files from future phases
- Modify files outside the active phase scope
- Load the full catalog.json into context (use queries/slices)

## Phase Execution Rules

1. **Never implement future phases early** — each phase is independent
2. **Do not modify files outside the active phase** — check "allowed files" in the phase doc
3. **Validate repo structure before coding** — the parser must verify expected dirs exist
4. **One phase per chat session** — start fresh with the phase prompt
5. **Complete the checklist** before declaring a phase done

## Naming Conventions

| Entity | Convention | Example |
|--------|-----------|---------|
| Phase files | `phase-N.md` | `plans/phase-3.md` |
| Phase prompts | `phase-N.txt` | `prompts/phase-3.txt` |
| React components | PascalCase | `PluginCard.tsx` |
| Utilities | camelCase | `parsePlugin.ts` |
| Data files | kebab-case | `catalog.json` |
| CSS classes | Tailwind utilities | — |

## Documentation Standards

- Phase docs follow the template in `reference/phase-template.md`
- Every phase doc must include: objective, scope, out of scope, dependencies, deliverables, checklist, execution prompt
- Decisions go in `docs/decisions.md` with date and rationale

## Change Policies

- New architectural decisions must be recorded in `docs/decisions.md`
- Changes to the data model require updating `reference/data-model.md`
- Adding a phase requires updating `docs/roadmap.md`

## Key File Index

| File | Purpose |
|------|---------|
| `docs/project-overview.md` | Problem statement and goals |
| `docs/architecture.md` | System design and data flow |
| `docs/roadmap.md` | Phase order and dependencies |
| `docs/decisions.md` | Architectural decision log |
| `reference/data-model.md` | Entity definitions for catalog.json |
| `reference/repo-structure.md` | Source repo layout reference |
| `reference/phase-template.md` | Template for phase files |
| `plans/phase-N.md` | Phase-specific plan |
| `prompts/phase-N.txt` | Standalone prompt to start phase N |
| `workspace/notes.md` | Scratchpad for active work |
