# Data Model — catalog.json

## TypeScript Types

```typescript
/** Root structure of catalog.json */
interface Catalog {
  metadata: CatalogMetadata;
  categories: Category[];
  plugins: Plugin[];
}

interface CatalogMetadata {
  name: string;                // "claude-code-workflows"
  version: string;             // From marketplace.json metadata.version
  owner: string;               // "wshobson"
  generatedAt: string;         // ISO 8601 timestamp
  pluginCount: number;
  agentCount: number;
  skillCount: number;
  commandCount: number;
}

interface Author {
  name: string;
  email?: string;              // Most plugins
  url?: string;                // Community contributions
}

interface Plugin {
  name: string;                // e.g. "backend-development"
  description: string;
  version: string;
  category: string;            // Category ID
  author: Author;
  license: string;             // "MIT" or "Apache-2.0"
  homepage: string;
  installCommand: string;      // "/plugin install <name>@claude-code-workflows"
  agents: Agent[];
  skills: Skill[];
  commands: Command[];
}

interface Agent {
  name: string;                // From frontmatter `name`
  description: string;         // From frontmatter `description`
  model: "opus" | "sonnet" | "haiku" | "inherit";
  tools?: string[];            // Optional, e.g. ["Read", "Glob", "Grep", "Bash"]
  color?: string;              // Optional, e.g. "blue", "cyan"
  sourceFile: string;          // Relative path from repo root
}

interface Skill {
  name: string;                // From SKILL.md frontmatter `name`
  description: string;         // From SKILL.md frontmatter `description`
  version?: string;            // Optional, only 14/146 skills have it
  sourceFile: string;          // Relative path from repo root
}

interface Command {
  name: string;                // From frontmatter `description` or filename
  description: string;         // From frontmatter or first heading
  argumentHint?: string;       // From frontmatter `argument-hint`
  allowedTools?: string[];     // From `allowed-tools` or `tool_access`
  tags?: string[];             // From frontmatter `tags`
  sourceFile: string;          // Relative path from repo root
}

interface Category {
  id: string;                  // e.g. "development"
  label: string;               // e.g. "Development"
  pluginCount: number;
}
```

## Top-Level JSON Structure

```json
{
  "metadata": {
    "name": "claude-code-workflows",
    "version": "1.5.6",
    "owner": "wshobson",
    "generatedAt": "2026-03-15T00:00:00Z",
    "pluginCount": 72,
    "agentCount": 177,
    "skillCount": 146,
    "commandCount": 90
  },
  "categories": [...],
  "plugins": [...]
}
```

## Plugin Example

```json
{
  "name": "backend-development",
  "description": "Backend API design, GraphQL architecture, workflow orchestration with Temporal, and test-driven backend development",
  "version": "1.3.1",
  "category": "development",
  "author": { "name": "Seth Hobson", "email": "seth@major7apps.com" },
  "license": "MIT",
  "homepage": "https://github.com/wshobson/agents",
  "installCommand": "/plugin install backend-development@claude-code-workflows",
  "agents": [...],
  "skills": [...],
  "commands": [...]
}
```

## Agent Example

```json
{
  "name": "conductor-validator",
  "description": "Validates Conductor project artifacts for completeness, consistency, and correctness.",
  "model": "opus",
  "tools": ["Read", "Glob", "Grep", "Bash"],
  "color": "cyan",
  "sourceFile": "plugins/conductor/agents/conductor-validator.md"
}
```

## Skill Example

```json
{
  "name": "context-driven-development",
  "description": "Creates and maintains project context artifacts...",
  "version": "1.0.0",
  "sourceFile": "plugins/conductor/skills/context-driven-development/SKILL.md"
}
```

## Command Example (with frontmatter)

```json
{
  "name": "implement",
  "description": "Execute tasks from a track's implementation plan following TDD workflow",
  "argumentHint": "[track-id] [--task X.Y] [--phase N]",
  "sourceFile": "plugins/conductor/commands/implement.md"
}
```

## Command Example (without frontmatter)

```json
{
  "name": "doc-generate",
  "description": "Automated Documentation Generation",
  "sourceFile": "plugins/code-documentation/commands/doc-generate.md"
}
```

## Category Example

```json
{
  "id": "development",
  "label": "Development",
  "pluginCount": 7
}
```

## Known Categories (23)

accessibility, ai-ml, api, blockchain, business, data, database, development, documentation, finance, gaming, infrastructure, languages, marketing, modernization, operations, payments, performance, quality, security, testing, utilities, workflows

## Relationships

```
Category 1──N Plugin 1──N Agent
                       1──N Skill
                       1──N Command
```

## Actual Entity Counts

| Entity | Count |
|--------|-------|
| Plugins | 72 |
| Agents | 177 |
| Skills | 146 |
| Commands | 90 (40 with frontmatter, 50 without) |
| Categories | 23 |

## Install Command Format

Verified from repository README.md and docs:

- **Basic**: `/plugin install <plugin-name>` — installs from configured sources
- **Explicit source**: `/plugin install <plugin-name>@claude-code-workflows` — specifies package

The catalog should use the explicit format: `/plugin install <name>@claude-code-workflows`

## Parser Notes

- All agents always have frontmatter with `name`, `description`, `model`
- All skills always have frontmatter with `name`, `description`; `version` is optional
- Commands may or may not have frontmatter — derive name from filename, description from heading if absent
- Skills are always at `skills/<name>/SKILL.md` (uppercase filename, one per directory)
- Ignore `references/`, `assets/`, `scripts/` subdirectories within skills
- Ignore `templates/` and `README.md` at the plugin level
- See `reference/edge-cases.md` for full anomaly documentation
