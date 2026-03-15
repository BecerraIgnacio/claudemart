# Phase 5 — Plugin Detail Page

## Objective

Build the plugin detail page showing all agents, skills, and commands belonging to a plugin.

## Scope

- Plugin header with metadata (name, description, version, category, author, license)
- Agents list with model tier badges
- Skills list with descriptions
- Commands list with descriptions
- Install command display with copy button
- Back navigation to explorer
- Static generation for all plugin pages

## Out of Scope

- Cart integration (Phase 6)
- Related plugins suggestions
- Agent/skill deep-dive pages

## Dependencies

- Phase 3 completed (detail page shell, types, routing)

## Required Inputs

- `src/app/plugin/[name]/page.tsx` — page shell
- `src/types/catalog.ts` — types
- `catalog.json` — data

## Deliverables

- Updated `src/app/plugin/[name]/page.tsx` — full detail page
- `src/components/AgentList.tsx`
- `src/components/SkillList.tsx`
- `src/components/CommandList.tsx`
- `src/components/InstallCommand.tsx`
- `src/components/CopyButton.tsx`

## Completion Criteria

- [ ] Detail page renders for every plugin (72 pages)
- [ ] Agents, skills, commands displayed correctly
- [ ] Install command shown with copy-to-clipboard
- [ ] Model tier badges on agents (opus/sonnet/haiku)
- [ ] Back navigation works
- [ ] Static generation works for all plugin pages
- [ ] Handles plugins with missing agents/skills/commands gracefully

## Risks

- Some plugins may have zero agents or zero commands
- Frontmatter data may be sparse for some entities

## Open Decisions

- Layout: tabs vs sections for agents/skills/commands
- Whether to show entity count summaries
- Breadcrumb navigation style

## Checklist

- [ ] Implement generateStaticParams for all plugins
- [ ] Build plugin header with metadata
- [ ] Create AgentList component
- [ ] Create SkillList component
- [ ] Create CommandList component
- [ ] Create InstallCommand with CopyButton
- [ ] Handle empty entity lists
- [ ] Test with plugins of varying complexity
- [ ] Verify all 72 pages build successfully

## Context Needed

- `claude.md`
- `src/types/catalog.ts`
- `src/app/plugin/[name]/page.tsx`
- `reference/data-model.md`

## Allowed Files

- `src/app/plugin/[name]/*`
- `src/components/*`

## Protected Files

- `parser/*`
- `catalog.json`
- `src/app/page.tsx` (explorer)
- `src/app/cart/*`

## Execution Prompt

See `prompts/phase-5.txt`
