# Phase 0 — Technical Definition

## Objective

Finalize the technical stack, initialize the project with tooling, and validate all assumptions.

## Scope

- Initialize git repository
- Initialize Next.js project with App Router
- Configure Tailwind CSS
- Configure TypeScript
- Set up ESLint and Prettier
- Create folder structure for parser and web app
- Validate that the source repo is accessible
- Document final stack decisions

## Out of Scope

- Writing the parser
- Building any UI components
- Creating catalog.json
- Researching the repo contents (that's Phase 1)

## Dependencies

- None (first phase)

## Required Inputs

- `docs/architecture.md` — system design
- `docs/decisions.md` — stack choices

## Deliverables

- Initialized Next.js project with TypeScript + Tailwind
- ESLint + Prettier configured
- `parser/` directory created (empty, with a README)
- `src/` directory with Next.js app structure
- `package.json` with all dependencies
- Git repository initialized with first commit

## Completion Criteria

- [x] `npm run dev` starts without errors
- [x] `npm run build` succeeds
- [x] `npm run lint` passes
- [x] TypeScript compiles with no errors
- [x] Project structure matches architecture doc
- [x] Git repo initialized with clean first commit

## Risks

- Next.js version changes may affect App Router APIs
- Tailwind v4 may have different config than v3

## Open Decisions

- Next.js version (latest stable)
- Tailwind version (latest stable)
- Whether to use `src/` directory or root-level `app/`

## Checklist

- [x] Run `npx create-next-app@latest` with TypeScript + Tailwind + App Router
- [x] Verify project runs
- [x] Create `parser/` directory with placeholder README
- [x] Configure ESLint rules
- [x] Configure Prettier
- [x] Remove boilerplate from default Next.js template
- [x] Create minimal layout and home page placeholder
- [x] Git init + first commit
- [x] Update `docs/decisions.md` with final version choices

## Context Needed

- `claude.md`
- `docs/architecture.md`
- `docs/decisions.md`

## Allowed Files

- Everything under `src/`
- `parser/`
- `package.json`, `tsconfig.json`, `tailwind.config.*`, `.eslintrc.*`, `.prettierrc`
- `next.config.*`
- `.gitignore`

## Protected Files

- `docs/*` (except `docs/decisions.md`)
- `plans/*`
- `prompts/*`
- `reference/*`

## Execution Prompt

See `prompts/phase-0.txt`
