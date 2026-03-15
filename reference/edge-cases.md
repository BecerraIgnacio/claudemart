# Edge Cases — Parser Must Handle

Documented from comprehensive analysis of all 72 plugins in wshobson/agents.

## 1. Missing Directories

Not all plugins have all three entity directories.

| Pattern | Count | Examples |
|---------|-------|---------|
| Plugins without `skills/` | 39 | agent-orchestration, c4-architecture, unit-testing |
| Plugins without `commands/` | 27 | api-scaffolding, blockchain-web3, shell-scripting |
| Plugins without `agents/` | 0 | All plugins have agents |

**Parser action**: Check for directory existence before scanning. Missing dirs are normal, not errors.

## 2. Commands Without Frontmatter

50 of 90 command files have **no YAML frontmatter**. They start directly with a markdown heading.

- Commands WITH frontmatter: 40 files
- Commands WITHOUT frontmatter: 50 files

**Parser action**: For commands without frontmatter, derive the name from the filename and extract description from the first `# Heading` or first paragraph.

## 3. Nested Skill Directories

Skills always live in `skills/<skill-name>/SKILL.md`, but some skill directories contain subdirectories:

| Subdirectory | Count | Purpose |
|--------------|-------|---------|
| `references/` | 25 | Reference markdown docs |
| `assets/` | 6 | JSON data files, templates |
| `scripts/` | 2 | Executable scripts (Python) |

Example: `plugins/llm-application-dev/skills/prompt-engineering-patterns/` contains `SKILL.md` plus `assets/`, `references/`, and `scripts/`.

**Parser action**: Only parse `SKILL.md` for metadata. Ignore subdirectories within skills for the catalog (they are supporting content, not separate entities).

## 4. Extra Directories in Plugins

Only one plugin has non-standard top-level directories:

- `conductor` has a `templates/` directory (8 code style guides + workflow templates)

**Parser action**: Ignore directories that aren't `agents/`, `skills/`, `commands/`, or `.claude-plugin/`.

## 5. README.md in Plugins

6 plugins have a `README.md` at the plugin root:
- agent-teams, conductor, dotnet-contribution, llm-application-dev, startup-business-analyst, ui-design

**Parser action**: Could use as long description source, but not required for MVP.

## 6. Inconsistent Tool Access Fields in Commands

Two different field names are used for the same purpose:
- `allowed-tools` (3 files in startup-business-analyst)
- `tool_access` (2 files in database-migrations)

**Parser action**: Normalize both to a single field in the catalog output.

## 7. Agent `model: inherit`

48 of 173 agents use `model: inherit` instead of specifying a model tier.

**Parser action**: Store as `"inherit"` in the catalog. UI can display this as "Uses parent model" or similar.

## 8. Agent `tools: []` (Empty Array)

Some agents declare an empty tools array, meaning they have no tool access.

**Parser action**: Parse as empty array, distinguish from field being absent.

## 9. Author Format Variations

Most plugins use `{ name, email }` but community contributions use `{ name, url }`:
- `julia-development` — author: Community Contribution, url: https://github.com/exAClior
- `arm-cortex-microcontrollers` — author: Ryan Snodgrass, url: https://github.com/rsnodgrass
- `shell-scripting` — author: Ryan Snodgrass, url: https://github.com/rsnodgrass

**Parser action**: Handle both `email` and `url` fields in the author object.

## 10. License Variation

71 plugins use `"MIT"`. One plugin uses `"Apache-2.0"`:
- `conductor` — license: Apache-2.0

**Parser action**: Store the license string as-is, don't assume MIT.

## 11. Entity Counts Differ from Metadata Description

The marketplace description says "112 specialized agents" and "146 skills" but actual counts are:
- Agents: 177 files
- Skills: 146 files
- Commands: 90 files

**Parser action**: Use actual file counts, not metadata description numbers.

## 12. Duplicate Agent Names Across Plugins

Some agent names appear in multiple plugins (e.g., `test-automator` exists in both `unit-testing` and `full-stack-orchestration`).

**Parser action**: Scope agent identity to its parent plugin. Use `plugin/agent` as a unique identifier.

## 13. Skill `version` Field is Rare

Only 14 of 146 skills have a `version` field. It should be treated as optional.

## 14. Command `argument-hint` Patterns

The `argument-hint` field uses CLI-style patterns:
- `"<required-arg>"` — required positional
- `"[optional-arg]"` — optional positional
- `"[--flag]"` — optional flag
- `"<type> <name>"` — multiple positional args
- `"[track-id] [--task X.Y] [--phase N]"` — mixed

**Parser action**: Store as raw string. UI can render with syntax highlighting.
