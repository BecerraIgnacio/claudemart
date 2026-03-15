# Architectural Decisions

## ADR-001: Next.js with Static Generation

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: Use Next.js App Router with static site generation.
**Rationale**: The catalog is read-only data that changes infrequently. Static generation means zero runtime cost, deploy-anywhere (Vercel, Netlify, GitHub Pages), and fast page loads.
**Alternatives considered**: Plain React (no SSG benefits), Astro (less ecosystem), Vue/Nuxt (team preference for React).

## ADR-002: Single catalog.json Data Source

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: The parser produces a single `catalog.json` that the UI consumes at build time.
**Rationale**: 72 plugins with ~300 total entities fits comfortably in a single JSON file (<1MB). No database needed. Easy to version, cache, and debug.
**Trade-off**: If the repo grows to thousands of plugins, we'd need to split or paginate. Acceptable risk for current scale.

## ADR-003: Parser Separate from UI

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: The parser/indexer is a standalone Node.js script, not part of the Next.js app.
**Rationale**: Separation of concerns. Parser can run in CI, locally, or on-demand. UI has zero dependency on GitHub API at runtime.

## ADR-004: Tailwind CSS

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: Use Tailwind CSS for styling.
**Rationale**: Utility-first CSS scales well, avoids naming debates, works natively with Next.js. Good for rapid prototyping.

## ADR-005: localStorage Cart

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: Store cart state in localStorage with no backend.
**Rationale**: MVP scope. No user accounts needed. Cart is ephemeral — users generate a script and paste it. No need for persistence beyond the session.

## ADR-006: Markdown Frontmatter Parsing

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: Extract entity metadata from YAML frontmatter in markdown files.
**Rationale**: The source repo uses markdown with frontmatter for agents, skills, and commands. This is the standard Claude Code plugin format.

---

## ADR-007: Final Version Choices (Phase 0)

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: Lock initial stack versions as follows:
- Next.js 16.1.6 (App Router with Turbopack)
- React 19.2.3
- TypeScript 5.9.3
- Tailwind CSS 4.2.1
- ESLint 9 with eslint-config-next + eslint-config-prettier
- Prettier 3.8.1
- Using `src/` directory layout

**Rationale**: These are the latest stable versions as of project initialization. The `src/` directory keeps app code separate from config files and project docs.

---

## ADR-008: Install Command Format

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: Use `/plugin install <name>@claude-code-workflows` as the install command format in the catalog.
**Rationale**: Verified from the repository README.md. The `@claude-code-workflows` suffix explicitly specifies the package source. The simpler `/plugin install <name>` also works when the source is already configured, but the explicit form is safer for users who may not have the source configured.

---

## ADR-009: Command Description Fallback Strategy

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: For commands without YAML frontmatter (50 of 90), derive name from filename and description from the first `# Heading` in the markdown body.
**Rationale**: 55% of command files lack frontmatter. We cannot skip them — they are real commands that users can invoke. The first heading consistently describes the command's purpose across all inspected files.

---

## ADR-010: Flatten Skill Hierarchy

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: Treat skills as flat entities scoped to their parent plugin. Do not preserve the `references/`, `assets/`, `scripts/` subdirectory hierarchy in the catalog.
**Rationale**: Subdirectories within skill folders contain supporting content (reference docs, templates, scripts), not separate entities. Only `SKILL.md` contains catalog-relevant metadata. The 25 `references/` dirs, 6 `assets/` dirs, and 2 `scripts/` dirs are implementation details.

---

## ADR-011: Normalize Tool Access Fields

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: Normalize `allowed-tools` and `tool_access` command frontmatter fields into a single `allowedTools` field in the catalog.
**Rationale**: Two different field names are used for the same concept across different plugins. The catalog should present a consistent interface.

---

## ADR-012: Weekly Scheduled Catalog Update via GitHub Actions

**Date**: 2026-03-15
**Status**: Accepted

**Decision**: Use a GitHub Actions workflow triggered weekly (Monday 06:00 UTC) and via manual dispatch to rebuild `catalog.json`. The workflow clones the source repo, runs the parser, diffs the output, and commits only if there are changes.
**Rationale**: Weekly cadence balances freshness with CI cost — the source repo does not change daily. Manual dispatch covers urgent updates. Diffing before commit avoids noise in git history. No deploy trigger for now; the site rebuilds on push to main via existing Vercel/Netlify integration.
**Alternatives considered**: Daily cron (unnecessary given source repo activity), webhook from source repo (requires cross-repo configuration and secrets), manual-only (easy to forget).

---

## Open Decisions

- **Search implementation**: Client-side (Fuse.js) vs build-time index. Decide in Phase 4.
