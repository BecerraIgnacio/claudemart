import { readFileSync } from "fs";
import { join } from "path";
import type { Catalog, Plugin } from "@/types/catalog";

const catalogPath = join(process.cwd(), "data", "catalog.json");
const catalog: Catalog = JSON.parse(readFileSync(catalogPath, "utf-8"));

export function getCatalog(): Catalog {
  return catalog;
}

export function getPlugins(): Plugin[] {
  return catalog.plugins;
}

export function getPluginByName(name: string): Plugin | undefined {
  return catalog.plugins.find((p) => p.name === name);
}

export function getPluginNames(): string[] {
  return catalog.plugins.map((p) => p.name);
}
