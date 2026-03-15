# Frontmatter Fields Reference

Documented from comprehensive analysis of all 72 plugins in wshobson/agents.

## Agent Frontmatter (173 files)

Found in `plugins/<plugin>/agents/*.md`. All agents have YAML frontmatter.

| Field | Frequency | Required | Type | Values/Notes |
|-------|-----------|----------|------|--------------|
| `name` | 173/173 | Yes | string | Matches filename without `.md` |
| `description` | 173/173 | Yes | string | Multi-sentence capability description |
| `model` | 173/173 | Yes | string | `sonnet` (59), `opus` (49), `inherit` (48), `haiku` (17) |
| `tools` | 6/173 | No | string/array | e.g. `Read, Glob, Grep, Bash` or `[]` |
| `color` | 8/173 | No | string | `blue`, `cyan`, `green`, `magenta`, `red`, `yellow` |

### Notes
- `model: inherit` means the agent uses whatever model the parent context is using
- `tools` field found only in agent-teams (4), arm-cortex-microcontrollers (1), conductor (1)
- `color` field found only in agent-teams (4) and conductor-related agents
- `tools: []` means no tools (empty array); otherwise comma-separated list

## Skill Frontmatter (146 files)

Found in `plugins/<plugin>/skills/<skill-name>/SKILL.md`. All skills have YAML frontmatter.

| Field | Frequency | Required | Type | Values/Notes |
|-------|-----------|----------|------|--------------|
| `name` | 146/146 | Yes | string | Matches parent directory name |
| `description` | 146/146 | Yes | string | Multi-sentence usage description |
| `version` | 14/146 | No | string | Semantic version, e.g. `"1.0.0"` |

### Notes
- Skills never have a `model` field
- The skill name always matches the containing directory name
- The file is always named `SKILL.md` (uppercase)
- `version` appears in conductor (3), agent-teams (6), and a few others

## Command Frontmatter (40 of 90 files)

Found in `plugins/<plugin>/commands/*.md`. Only 40/90 commands have YAML frontmatter.

| Field | Frequency | Required | Type | Values/Notes |
|-------|-----------|----------|------|--------------|
| `description` | 40/40 | Yes* | string | Short description of what the command does |
| `argument-hint` | 34/40 | No | string | CLI-style usage hint, e.g. `"<feature> [--stack react]"` |
| `allowed-tools` | 3/40 | No | array | Tool names the command can use |
| `tool_access` | 2/40 | No | array | Same purpose as `allowed-tools` (alternate name) |
| `tags` | 2/40 | No | array | Categorization tags |
| `version` | 2/40 | No | string | Semantic version |
| `keywords` | 1/40 | No | array | Search keywords |
| `globs` | 1/40 | No | array | File glob patterns the command operates on |

\* Required only when frontmatter is present. 50 commands have no frontmatter at all.

### Notes
- Commands without frontmatter start directly with a markdown heading (`# Title`)
- `allowed-tools` and `tool_access` serve the same purpose (inconsistent naming)
- The command name is derived from the filename (e.g., `team-spawn.md` → `team-spawn`)

## Plugin Metadata (plugin.json)

Found in `plugins/<plugin>/.claude-plugin/plugin.json`. Every plugin has one.

| Field | Frequency | Required | Type | Notes |
|-------|-----------|----------|------|-------|
| `name` | 72/72 | Yes | string | Plugin identifier |
| `version` | 72/72 | Yes | string | Semantic version |
| `description` | 72/72 | Yes | string | Plugin description |
| `author` | 72/72 | Yes | object | `{ name, email? }` or `{ name, url? }` |
| `license` | 72/72 | Yes | string | Usually `"MIT"`, one `"Apache-2.0"` |

### Notes
- Author object uses `email` for most plugins, `url` for community contributions
- This is redundant with marketplace.json but scoped to the plugin level

## Top-Level marketplace.json

Found at `.claude-plugin/marketplace.json`.

| Field | Frequency | Type | Notes |
|-------|-----------|------|-------|
| `name` | 72/72 | string | Plugin identifier |
| `source` | 72/72 | string | Relative path, e.g. `"./plugins/code-documentation"` |
| `description` | 72/72 | string | Plugin description |
| `version` | 72/72 | string | Semantic version |
| `author` | 72/72 | object | `{ name, email? }` or `{ name, url? }` |
| `homepage` | 72/72 | string | Always `"https://github.com/wshobson/agents"` |
| `license` | 72/72 | string | Usually `"MIT"` |
| `category` | 72/72 | string | One of 23 categories |
