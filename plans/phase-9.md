# Phase 9 — Optional Extras

## Objective

Implement optional enhancements based on user needs and feedback.

## Scope (pick and choose)

- Plugin comparison view (side by side)
- "Popular plugins" or "recommended bundles" section
- Plugin dependency graph visualization
- Analytics (page views, popular plugins)
- Share cart via URL (encode cart in query params)
- Theme customization
- Plugin README rendering
- Agent/skill detail pages (dedicated routes)
- Export cart as different formats (JSON, YAML)
- Keyboard shortcuts

## Out of Scope

- Core feature changes (those are bug fixes, not extras)
- Backend or database additions

## Dependencies

- Phase 6 completed (core MVP)
- Phase 7 recommended (polished base)

## Required Inputs

- User feedback on desired features
- Current codebase from all previous phases

## Deliverables

- Varies based on selected features

## Completion Criteria

- [ ] Selected features implemented and tested
- [ ] No regressions in existing functionality
- [ ] Performance remains acceptable

## Risks

- Feature creep
- Complexity growth without clear value

## Open Decisions

- Which extras to implement (defer until MVP feedback)
- Priority order

## Checklist

- [ ] Gather feedback on MVP
- [ ] Prioritize extras
- [ ] Implement selected features
- [ ] Test for regressions
- [ ] Update documentation

## Context Needed

- `claude.md`
- Relevant `src/` files for the feature being implemented

## Allowed Files

- `src/**/*`
- `docs/decisions.md`

## Protected Files

- `parser/*` (unless adding new export formats)
- `catalog.json`

## Execution Prompt

See `prompts/phase-9.txt`
