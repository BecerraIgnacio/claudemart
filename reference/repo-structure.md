# Source Repository Structure

Repository: https://github.com/wshobson/agents

## Top-Level Layout

```
wshobson/agents/
├── .claude-plugin/
│   └── marketplace.json          # Plugin registry (72 entries)
├── plugins/                       # 72 plugin directories
│   ├── accessibility-compliance/
│   ├── agent-orchestration/
│   ├── agent-teams/
│   ├── api-scaffolding/
│   ├── api-testing-observability/
│   ├── application-performance/
│   ├── arm-cortex-microcontrollers/
│   ├── backend-api-security/
│   ├── backend-development/
│   ├── blockchain-web3/
│   ├── business-analytics/
│   ├── c4-architecture/
│   ├── cicd-automation/
│   ├── cloud-infrastructure/
│   ├── code-documentation/
│   ├── code-refactoring/
│   ├── codebase-cleanup/
│   ├── comprehensive-review/
│   ├── conductor/
│   ├── content-marketing/
│   ├── context-management/
│   ├── customer-sales-automation/
│   ├── data-engineering/
│   ├── data-validation-suite/
│   ├── database-cloud-optimization/
│   ├── database-design/
│   ├── database-migrations/
│   ├── debugging-toolkit/
│   ├── dependency-management/
│   ├── deployment-strategies/
│   ├── deployment-validation/
│   ├── developer-essentials/
│   ├── distributed-debugging/
│   ├── documentation-generation/
│   ├── dotnet-contribution/
│   ├── error-debugging/
│   ├── error-diagnostics/
│   ├── framework-migration/
│   ├── frontend-mobile-development/
│   ├── frontend-mobile-security/
│   ├── full-stack-orchestration/
│   ├── functional-programming/
│   ├── game-development/
│   ├── git-pr-workflows/
│   ├── hr-legal-compliance/
│   ├── incident-response/
│   ├── javascript-typescript/
│   ├── julia-development/
│   ├── jvm-languages/
│   ├── kubernetes-operations/
│   ├── llm-application-dev/
│   ├── machine-learning-ops/
│   ├── multi-platform-apps/
│   ├── observability-monitoring/
│   ├── payment-processing/
│   ├── performance-testing-review/
│   ├── python-development/
│   ├── quantitative-trading/
│   ├── reverse-engineering/
│   ├── security-compliance/
│   ├── security-scanning/
│   ├── seo-analysis-monitoring/
│   ├── seo-content-creation/
│   ├── seo-technical-optimization/
│   ├── shell-scripting/
│   ├── startup-business-analyst/
│   ├── systems-programming/
│   ├── tdd-workflows/
│   ├── team-collaboration/
│   ├── ui-design/
│   ├── unit-testing/
│   └── web-scripting/
├── tools/
│   ├── requirements.txt
│   └── yt-design-extractor.py
├── docs/
│   ├── plugins.md
│   ├── agents.md
│   ├── agent-skills.md
│   ├── usage.md
│   └── architecture.md
├── .github/
│   ├── CODE_OF_CONDUCT.md
│   └── CONTRIBUTING.md
├── .gitignore
├── LICENSE (MIT)
├── Makefile
└── README.md
```

## Plugin Internal Structure

Plugins follow this general pattern, but not all directories are present in every plugin:

```
plugins/<plugin-name>/
├── .claude-plugin/
│   └── plugin.json            # Always present (name, version, description, author, license)
├── agents/                    # Always present (1+ .md files with frontmatter)
│   └── *.md
├── commands/                  # Present in 45/72 plugins (*.md, frontmatter optional)
│   └── *.md
├── skills/                    # Present in 33/72 plugins
│   └── <skill-name>/
│       ├── SKILL.md           # Always uppercase, always has frontmatter
│       ├── references/        # Optional (25 skills have this)
│       ├── assets/            # Optional (6 skills have this)
│       └── scripts/           # Optional (2 skills have this)
├── templates/                 # Only in conductor plugin
├── README.md                  # Optional (6 plugins have this)
```

### Example: conductor plugin (most complex)

```
plugins/conductor/
├── .claude-plugin/
│   └── plugin.json
├── agents/
│   └── conductor-validator.md
├── commands/
│   ├── implement.md
│   ├── manage.md
│   ├── new-track.md
│   ├── revert.md
│   ├── setup.md
│   └── status.md
├── skills/
│   ├── context-driven-development/
│   │   ├── SKILL.md
│   │   └── references/
│   │       └── artifact-templates.md
│   ├── track-management/
│   │   └── SKILL.md
│   └── workflow-patterns/
│       └── SKILL.md
├── templates/
│   ├── code_styleguides/
│   │   ├── csharp.md, dart.md, general.md, go.md,
│   │   │   html-css.md, javascript.md, python.md, typescript.md
│   ├── index.md, product.md, product-guidelines.md,
│   │   tech-stack.md, track-metadata.json, track-plan.md,
│   │   track-spec.md, tracks.md, workflow.md
└── README.md
```

### Example: shell-scripting (skills-only, no commands)

```
plugins/shell-scripting/
├── .claude-plugin/
│   └── plugin.json
├── agents/
│   ├── bash-pro.md
│   └── posix-shell-pro.md
└── skills/
    ├── bash-defensive-patterns/
    │   └── SKILL.md
    ├── bats-testing-patterns/
    │   └── SKILL.md
    └── shellcheck-configuration/
        └── SKILL.md
```

### Example: unit-testing (commands-only, no skills)

```
plugins/unit-testing/
├── .claude-plugin/
│   └── plugin.json
├── agents/
│   ├── debugger.md
│   └── test-automator.md
└── commands/
    └── test-generate.md
```

## marketplace.json Structure

Each plugin entry in `.claude-plugin/marketplace.json`:

```json
{
  "name": "backend-development",
  "source": "./plugins/backend-development",
  "description": "Backend API design, GraphQL architecture...",
  "version": "1.3.1",
  "author": { "name": "Seth Hobson", "email": "seth@major7apps.com" },
  "homepage": "https://github.com/wshobson/agents",
  "license": "MIT",
  "category": "development"
}
```

Top-level metadata:

```json
{
  "name": "claude-code-workflows",
  "owner": { "name": "Seth Hobson", "email": "seth@major7apps.com", "url": "https://github.com/wshobson" },
  "metadata": { "description": "...", "version": "1.5.6" },
  "plugins": [...]
}
```

## Key Facts for Parser

1. **marketplace.json** is the authoritative plugin list (72 entries)
2. **agents/** always exists, contains `.md` files with YAML frontmatter (name, description, model)
3. **skills/** contains subdirectories, each with a `SKILL.md` (uppercase) with frontmatter (name, description)
4. **commands/** contains `.md` files; only 40/90 have frontmatter
5. **.claude-plugin/plugin.json** exists in every plugin (redundant with marketplace.json)
6. Not all plugins have all three entity dirs: 39 lack skills/, 27 lack commands/, all have agents/
7. Only `conductor` has an extra `templates/` directory
8. 6 plugins have a `README.md` at the plugin root
9. Skill directories may contain `references/`, `assets/`, `scripts/` subdirs (supporting content, not entities)
