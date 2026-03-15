# Phase 1 — Repository Research & Data Model

## Objective

Deeply research the `wshobson/agents` repository structure and produce a validated, complete data model for `catalog.json`.

## Scope

- Clone or fetch the source repo
- Inspect every plugin directory structure
- Read sample agent, skill, and command markdown files
- Document all frontmatter fields found
- Identify edge cases (nested skills, missing dirs, extra fields)
- Finalize the catalog.json schema
- Document install command format

## Out of Scope

- Writing the parser code
- Building UI
- Processing all 72 plugins (sample 5-10 representative ones)

## Dependencies

- Phase 0 completed (project initialized)

## Required Inputs

- `reference/repo-structure.md` — expected layout
- `reference/data-model.md` — draft schema
- Access to https://github.com/wshobson/agents

## Deliverables

- Updated `reference/data-model.md` with validated schema
- Updated `reference/repo-structure.md` with any corrections
- `reference/frontmatter-fields.md` — all frontmatter fields found across entity types
- `reference/edge-cases.md` — anomalies the parser must handle
- Updated `docs/decisions.md` with any new decisions

## Completion Criteria

- [x] At least 8 plugins inspected in detail (10 inspected + full structural scan of all 72)
- [x] All entity types (agent, skill, command) have documented frontmatter fields
- [x] Edge cases documented (14 edge cases in reference/edge-cases.md)
- [x] catalog.json schema finalized with TypeScript types
- [x] Install command format verified (`/plugin install <name>@claude-code-workflows`)

## Risks

- Frontmatter may be inconsistent across plugins
- Some plugins may have non-standard structures
- Repo may change between research and parser implementation

## Open Decisions

- How to handle plugins with no agents/skills/commands
- How to parse skill subdirectories (flatten or preserve hierarchy?)
- Whether to include tool definitions from `tools/` directory

## Checklist

- [x] Clone or fetch the source repo
- [x] Inspect 3 simple plugins (unit-testing, code-refactoring, shell-scripting)
- [x] Inspect 3 complex plugins (conductor, full-stack-orchestration, llm-application-dev)
- [x] Inspect 2 language plugins (python-development, javascript-typescript)
- [x] Document all agent frontmatter fields
- [x] Document all skill frontmatter fields
- [x] Document all command frontmatter fields
- [x] Check .claude-plugin/ config files within plugins
- [x] Verify install command syntax
- [x] Update data model with findings
- [x] Write edge cases document
- [x] Update decisions log

## Context Needed

- `claude.md`
- `reference/data-model.md`
- `reference/repo-structure.md`

## Allowed Files

- `reference/data-model.md`
- `reference/repo-structure.md`
- `reference/frontmatter-fields.md` (new)
- `reference/edge-cases.md` (new)
- `docs/decisions.md`

## Protected Files

- `src/*`
- `parser/*`
- `plans/*` (except this file)
- `prompts/*`

## Execution Prompt

See `prompts/phase-1.txt`
