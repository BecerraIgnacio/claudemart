# Phase 8 — Catalog Auto-Update

## Objective

Automate catalog.json regeneration when the source repository changes.

## Scope

- GitHub Actions workflow to rebuild catalog.json
- Trigger: scheduled (weekly) or manual dispatch
- Clone source repo, run parser, commit updated catalog.json
- Optionally trigger site rebuild/deploy

## Out of Scope

- Real-time updates
- Webhook-based triggers (consider for future)
- Parser changes (use existing parser from Phase 2)

## Dependencies

- Phase 2 completed (working parser)
- Phase 6 completed (deployable site)

## Required Inputs

- `parser/*` — existing parser
- Deployment configuration

## Deliverables

- `.github/workflows/update-catalog.yml`
- Documentation on update process
- Optionally: deploy trigger after catalog update

## Completion Criteria

- [x] GitHub Action runs successfully
- [x] catalog.json is regenerated correctly
- [x] Updated catalog.json is committed or deployed
- [x] Manual trigger works
- [x] Scheduled trigger configured

## Risks

- Source repo access from GitHub Actions
- Parser failures should not break the site
- Need to handle parser errors gracefully

## Open Decisions

- Update frequency: daily vs weekly
- Deploy trigger: auto-deploy or manual
- Whether to diff catalog.json and skip if unchanged

## Checklist

- [x] Create GitHub Actions workflow
- [x] Configure repo clone step
- [x] Run parser in CI
- [x] Compare output with existing catalog.json
- [x] Commit changes if different
- [x] Configure schedule trigger
- [x] Test manual dispatch
- [x] Add error notifications
- [x] Document the process

## Context Needed

- `claude.md`
- `parser/README.md`
- `parser/package.json`

## Allowed Files

- `.github/workflows/*`
- `docs/decisions.md` (to record update strategy)

## Protected Files

- `src/*`
- `parser/*` (read only)
- `catalog.json` (only modified by the CI process)

## Execution Prompt

See `prompts/phase-8.txt`
