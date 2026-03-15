# Roadmap

## Phase Dependencies

```
Phase 0 (Tech Definition)
    │
    ▼
Phase 1 (Repo Research & Data Model)
    │
    ▼
Phase 2 (Parser/Indexer) ──────────────┐
    │                                   │
    ▼                                   ▼
Phase 3 (Frontend Foundation)     catalog.json exists
    │
    ▼
Phase 4 (Explorer & Search)
    │
    ▼
Phase 5 (Plugin Detail Page)
    │
    ▼
Phase 6 (Cart & Script Generator)
    │
    ▼
Phase 7 (UX Improvements)
    │
    ▼
Phase 8 (Catalog Auto-Update)
    │
    ▼
Phase 9 (Optional Extras)
```

## MVP Boundary

**MVP = Phases 0–6**. After Phase 6, users can discover plugins, view details, and generate install scripts.

Phases 7–9 are enhancements.

## Phase Summary

| Phase | Name | Depends On | Deliverable |
|-------|------|-----------|-------------|
| 0 | Technical Definition | — | Finalized stack, tooling, project config |
| 1 | Repo Research & Data Model | 0 | Entity schemas, repo structure map |
| 2 | Parser/Indexer | 1 | Working parser → catalog.json |
| 3 | Frontend Foundation | 2 | Next.js app, layout, routing, catalog loaded |
| 4 | Explorer & Search | 3 | Plugin grid, category filter, text search |
| 5 | Plugin Detail Page | 3 | Detail page showing agents/skills/commands |
| 6 | Cart & Script Gen | 4, 5 | Cart, script output, copy-to-clipboard |
| 7 | UX Improvements | 6 | Polish, responsive, accessibility |
| 8 | Catalog Auto-Update | 2 | CI pipeline to rebuild catalog.json |
| 9 | Optional Extras | 6 | Themes, comparison, analytics, etc. |

## Execution Notes

- Each phase runs in its own chat session
- Use `prompts/phase-N.txt` to start a phase
- Complete the checklist in `plans/phase-N.md` before moving on
- Record decisions in `docs/decisions.md`
