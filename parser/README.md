# Marketplace Parser

Reads the [wshobson/agents](https://github.com/wshobson/agents) repository and produces `data/catalog.json`.

## Setup

```bash
cd parser
npm install
```

## Usage

Clone the source repo into `workspace/agents` (default location):

```bash
git clone https://github.com/wshobson/agents.git workspace/agents
```

Run the parser:

```bash
npm run parse
```

Output is written to `data/catalog.json`.

### Custom paths

```bash
npx tsx src/index.ts <repo-path> <output-path>
```

## What it does

1. Reads `.claude-plugin/marketplace.json` for the plugin list
2. For each plugin, scans `agents/*.md`, `skills/*/SKILL.md`, `commands/*.md`
3. Parses YAML frontmatter from each markdown file
4. Handles edge cases (missing frontmatter, inconsistent fields, etc.)
5. Assembles the catalog and writes JSON output

## Expected counts

| Entity     | Count |
|------------|-------|
| Plugins    | 72    |
| Agents     | 177   |
| Skills     | 146   |
| Commands   | 90    |
| Categories | 23    |
