import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import fg from "fast-glob";

// --- Types ---

interface Author {
  name: string;
  email?: string;
  url?: string;
}

interface Agent {
  name: string;
  description: string;
  model: "opus" | "sonnet" | "haiku" | "inherit";
  tools?: string[];
  color?: string;
  sourceFile: string;
}

interface Skill {
  name: string;
  description: string;
  version?: string;
  sourceFile: string;
}

interface Command {
  name: string;
  description: string;
  argumentHint?: string;
  allowedTools?: string[];
  tags?: string[];
  sourceFile: string;
}

interface Plugin {
  name: string;
  description: string;
  version: string;
  category: string;
  author: Author;
  license: string;
  homepage: string;
  installCommand: string;
  agents: Agent[];
  skills: Skill[];
  commands: Command[];
}

interface Category {
  id: string;
  label: string;
  pluginCount: number;
}

interface CatalogMetadata {
  name: string;
  version: string;
  owner: string;
  generatedAt: string;
  pluginCount: number;
  agentCount: number;
  skillCount: number;
  commandCount: number;
}

interface Catalog {
  metadata: CatalogMetadata;
  categories: Category[];
  plugins: Plugin[];
}

// --- Config ---

const REPO_PATH =
  process.argv[2] ||
  path.resolve(import.meta.dirname, "../../workspace/agents");
const PROJECT_ROOT = path.resolve(import.meta.dirname, "../..");
const OUTPUT_PATH =
  process.argv[3] || path.join(PROJECT_ROOT, "data", "catalog.json");

// --- Helpers ---

function readJsonFile(filePath: string): unknown {
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

function parseFrontmatter(filePath: string): { data: Record<string, unknown>; content: string } {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return matter(raw);
  } catch (err) {
    console.warn(`  WARN: Could not parse frontmatter from ${filePath}: ${err}`);
    return { data: {}, content: "" };
  }
}

function toLabel(id: string): string {
  return id
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function parseTools(raw: unknown): string[] | undefined {
  if (raw === undefined || raw === null) return undefined;
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return undefined;
}

function extractFirstHeading(content: string): string | null {
  const match = content.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : null;
}

// --- Parsers ---

function parseAgents(pluginDir: string, pluginName: string): Agent[] {
  const agentsDir = path.join(pluginDir, "agents");
  if (!fs.existsSync(agentsDir)) return [];

  const files = fg.sync("*.md", { cwd: agentsDir, absolute: true });
  const agents: Agent[] = [];

  for (const file of files) {
    const { data, content } = parseFrontmatter(file);
    const filename = path.basename(file, ".md");
    const hasFrontmatter = Object.keys(data).length > 0;

    let name: string;
    let description: string;
    let model: string;

    if (hasFrontmatter && data.name && data.description && data.model) {
      name = String(data.name);
      description = String(data.description);
      model = String(data.model);
    } else {
      // Derive from content for agents without proper frontmatter
      console.warn(`  WARN: Agent missing frontmatter, deriving from content: ${file}`);
      name = filename;
      const heading = extractFirstHeading(content);
      // Use first paragraph after heading as description
      const paragraphs = content.split(/\n\n+/).filter((p) => !p.startsWith("#") && p.trim());
      description = paragraphs[0]?.trim() || heading || filename;
      model = "inherit";
    }

    const agent: Agent = {
      name,
      description,
      model: model as Agent["model"],
      sourceFile: path.relative(REPO_PATH, file),
    };

    const tools = parseTools(data.tools);
    if (tools !== undefined) agent.tools = tools;
    if (data.color) agent.color = String(data.color);

    agents.push(agent);
  }

  return agents;
}

function parseSkills(pluginDir: string, pluginName: string): Skill[] {
  const skillsDir = path.join(pluginDir, "skills");
  if (!fs.existsSync(skillsDir)) return [];

  const files = fg.sync("*/SKILL.md", { cwd: skillsDir, absolute: true });
  const skills: Skill[] = [];

  for (const file of files) {
    const { data } = parseFrontmatter(file);
    if (!data.name || !data.description) {
      console.warn(`  WARN: Skill missing required fields: ${file}`);
      continue;
    }

    const skill: Skill = {
      name: String(data.name),
      description: String(data.description),
      sourceFile: path.relative(REPO_PATH, file),
    };

    if (data.version) skill.version = String(data.version);

    skills.push(skill);
  }

  return skills;
}

function parseCommands(pluginDir: string, pluginName: string): Command[] {
  const commandsDir = path.join(pluginDir, "commands");
  if (!fs.existsSync(commandsDir)) return [];

  const files = fg.sync("*.md", { cwd: commandsDir, absolute: true });
  const commands: Command[] = [];

  for (const file of files) {
    const { data, content } = parseFrontmatter(file);
    const filename = path.basename(file, ".md");

    const hasFrontmatter = Object.keys(data).length > 0;

    let name = filename;
    let description: string;

    if (hasFrontmatter && data.description) {
      description = String(data.description);
    } else {
      const heading = extractFirstHeading(content);
      description = heading || filename;
    }

    const command: Command = {
      name,
      description,
      sourceFile: path.relative(REPO_PATH, file),
    };

    if (data["argument-hint"]) {
      command.argumentHint = String(data["argument-hint"]);
    }

    // Normalize allowed-tools / tool_access
    const toolsRaw = data["allowed-tools"] || data["tool_access"];
    if (toolsRaw) {
      command.allowedTools = Array.isArray(toolsRaw)
        ? toolsRaw.map(String)
        : String(toolsRaw).split(",").map((s) => s.trim());
    }

    if (data.tags) {
      command.tags = Array.isArray(data.tags) ? data.tags.map(String) : [String(data.tags)];
    }

    commands.push(command);
  }

  return commands;
}

// --- Main ---

async function main() {
  console.log(`Parsing repository at: ${REPO_PATH}`);

  // Validate repo exists
  const marketplacePath = path.join(REPO_PATH, ".claude-plugin", "marketplace.json");
  if (!fs.existsSync(marketplacePath)) {
    console.error(`ERROR: marketplace.json not found at ${marketplacePath}`);
    console.error("Make sure the wshobson/agents repo is cloned to the expected path.");
    process.exit(1);
  }

  // Read marketplace.json
  const marketplace = readJsonFile(marketplacePath) as {
    name: string;
    metadata: { version: string };
    owner: { name: string };
    plugins: Array<{
      name: string;
      source: string;
      description: string;
      version: string;
      author: Author;
      homepage: string;
      license: string;
      category: string;
    }>;
  };

  console.log(`Found ${marketplace.plugins.length} plugins in marketplace.json`);

  const categoryMap = new Map<string, number>();
  const plugins: Plugin[] = [];
  let totalAgents = 0;
  let totalSkills = 0;
  let totalCommands = 0;

  for (const entry of marketplace.plugins) {
    const pluginDir = path.resolve(REPO_PATH, entry.source.replace(/^\.\//, ""));

    if (!fs.existsSync(pluginDir)) {
      console.warn(`WARN: Plugin directory not found: ${pluginDir}`);
      continue;
    }

    const agents = parseAgents(pluginDir, entry.name);
    const skills = parseSkills(pluginDir, entry.name);
    const commands = parseCommands(pluginDir, entry.name);

    totalAgents += agents.length;
    totalSkills += skills.length;
    totalCommands += commands.length;

    const plugin: Plugin = {
      name: entry.name,
      description: entry.description,
      version: entry.version,
      category: entry.category,
      author: entry.author,
      license: entry.license,
      homepage: entry.homepage,
      installCommand: `/plugin install ${entry.name}@claude-code-workflows`,
      agents,
      skills,
      commands,
    };

    plugins.push(plugin);

    // Track categories
    categoryMap.set(entry.category, (categoryMap.get(entry.category) || 0) + 1);
  }

  // Build categories
  const categories: Category[] = Array.from(categoryMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([id, count]) => ({
      id,
      label: toLabel(id),
      pluginCount: count,
    }));

  // Assemble catalog
  const catalog: Catalog = {
    metadata: {
      name: marketplace.name,
      version: marketplace.metadata.version,
      owner: marketplace.owner.name,
      generatedAt: new Date().toISOString(),
      pluginCount: plugins.length,
      agentCount: totalAgents,
      skillCount: totalSkills,
      commandCount: totalCommands,
    },
    categories,
    plugins,
  };

  // Write output
  const outputDir = path.dirname(OUTPUT_PATH);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(catalog, null, 2));

  // Summary
  console.log("\n--- Catalog Summary ---");
  console.log(`Plugins:    ${catalog.metadata.pluginCount}`);
  console.log(`Agents:     ${catalog.metadata.agentCount}`);
  console.log(`Skills:     ${catalog.metadata.skillCount}`);
  console.log(`Commands:   ${catalog.metadata.commandCount}`);
  console.log(`Categories: ${categories.length}`);
  console.log(`\nOutput written to: ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
