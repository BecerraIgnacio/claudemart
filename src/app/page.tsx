import { Suspense } from "react";
import { getCatalog } from "@/lib/catalog";
import ExplorerView from "@/components/ExplorerView";

export default function Home() {
  const catalog = getCatalog();
  const { metadata, categories, plugins } = catalog;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Marketplace Explorer
        </h1>
        <p className="mt-2 text-gray-600">
          Browse {metadata.pluginCount} plugins with {metadata.agentCount}{" "}
          agents, {metadata.skillCount} skills, and {metadata.commandCount}{" "}
          commands.
        </p>
      </div>
      <Suspense>
        <ExplorerView plugins={plugins} categories={categories} />
      </Suspense>
    </div>
  );
}
