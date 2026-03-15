# Phase 2 — Repository Parser / Indexer

## Objective

Build a Node.js script that reads the `wshobson/agents` repository and produces a complete `catalog.json`.

## Scope

- Parser script in `parser/` directory
- Read marketplace.json for plugin list
- Scan each plugin's agents/, skills/, commands/ directories
- Parse markdown frontmatter from all entity files
- Handle edge cases documented in Phase 1
- Output valid catalog.json matching the data model
- Include basic error handling and logging

## Out of Scope

- Web UI
- Auto-update / CI pipeline (Phase 8)
- Fetching from GitHub API (clone locally first)

## Dependencies

- Phase 1 completed (data model finalized, edge cases known)

## Required Inputs

- `reference/data-model.md` — catalog.json schema
- `reference/frontmatter-fields.md` — fields to extract
- `reference/edge-cases.md` — anomalies to handle
- Cloned copy of `wshobson/agents` repo

## Deliverables

- `parser/index.ts` (or similar) — main parser script
- `parser/package.json` — dependencies (gray-matter, glob, etc.)
- `parser/tsconfig.json`
- `catalog.json` — generated output (placed in `public/` or `data/`)
- `parser/README.md` — usage instructions

## Completion Criteria

- [ ] Parser runs without errors: `npm run parse`
- [ ] catalog.json is valid JSON
- [ ] All 72 plugins present in output
- [ ] Agents, skills, commands correctly associated with plugins
- [ ] Edge cases handled gracefully
- [ ] Entity counts roughly match: ~112 agents, ~146 skills
- [ ] catalog.json matches the TypeScript types from Phase 1

## Risks

- Markdown parsing edge cases (no frontmatter, malformed YAML)
- File encoding issues
- Performance with 72 plugins (should be fast, but validate)

## Open Decisions

- Output location: `public/catalog.json` vs `data/catalog.json`
- Whether to include raw markdown content or just metadata
- glob library choice: fast-glob vs glob vs fs.readdir

## Checklist

- [ ] Set up parser/package.json with dependencies
- [ ] Implement marketplace.json reader
- [ ] Implement plugin directory scanner
- [ ] Implement markdown frontmatter parser
- [ ] Implement agent extraction
- [ ] Implement skill extraction (handle nested dirs)
- [ ] Implement command extraction
- [ ] Assemble catalog structure
- [ ] Add metadata (counts, timestamp)
- [ ] Write catalog.json output
- [ ] Test with full repo
- [ ] Validate output against schema
- [ ] Document usage in README

## Context Needed

- `claude.md`
- `reference/data-model.md`
- `reference/frontmatter-fields.md`
- `reference/edge-cases.md`

## Allowed Files

- `parser/*`
- `data/catalog.json` or `public/catalog.json`

## Protected Files

- `src/*`
- `docs/*`
- `plans/*`
- `reference/*`

## Execution Prompt

See `prompts/phase-2.txt`
