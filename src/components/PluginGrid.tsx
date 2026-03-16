import type { Plugin } from "@/types/catalog";
import PluginCard from "./PluginCard";

export default function PluginGrid({ plugins }: { plugins: Plugin[] }) {
  if (plugins.length === 0) {
    return (
      <div
        className="rounded-lg border border-dashed border-gray-700 py-16 text-center"
        role="status"
      >
        <svg
          className="mx-auto mb-3 h-10 w-10 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <p className="text-lg font-medium text-gray-100">No plugins found</p>
        <p className="mt-1 text-sm text-gray-400">
          Try adjusting your search or clearing the category filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {plugins.map((plugin) => (
        <PluginCard key={plugin.name} plugin={plugin} />
      ))}
    </div>
  );
}
