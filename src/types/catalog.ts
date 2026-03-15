export interface CatalogMetadata {
  name: string;
  version: string;
  owner: string;
  generatedAt: string;
  pluginCount: number;
  agentCount: number;
  skillCount: number;
  commandCount: number;
}

export interface Author {
  name: string;
  email?: string;
  url?: string;
}

export interface Agent {
  name: string;
  description: string;
  model: "opus" | "sonnet" | "haiku" | "inherit";
  tools?: string[];
  color?: string;
  sourceFile: string;
}

export interface Skill {
  name: string;
  description: string;
  version?: string;
  sourceFile: string;
}

export interface Command {
  name: string;
  description: string;
  argumentHint?: string;
  allowedTools?: string[];
  tags?: string[];
  sourceFile: string;
}

export interface Plugin {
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

export interface Category {
  id: string;
  label: string;
  pluginCount: number;
}

export interface Catalog {
  metadata: CatalogMetadata;
  categories: Category[];
  plugins: Plugin[];
}
