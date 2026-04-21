import Link from "next/link";
import type { Plugin } from "@/types/catalog";
import CartButton from "@/components/CartButton";

export default function PluginCard({ plugin }: { plugin: Plugin }) {
  return (
    <article className="group rounded-lg border border-gray-800 bg-gray-900 p-5 transition-shadow duration-200 hover:shadow-lg hover:shadow-black/30">
      <Link
        href={`/plugin/${plugin.name}`}
        className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-gray-100 transition-colors group-hover:text-blue-400">
            {plugin.name}
          </h3>
          <span className="shrink-0 rounded-full bg-gray-800 px-2.5 py-0.5 text-xs font-medium text-gray-400">
            v{plugin.version}
          </span>
        </div>
        <p className="mb-4 line-clamp-2 text-sm text-gray-400">
          {plugin.description}
        </p>
      </Link>
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-blue-900/30 px-2.5 py-0.5 text-xs font-medium text-blue-400">
          {plugin.category}
        </span>
        <div className="flex items-center gap-3">
          <div className="flex gap-3 text-xs text-gray-500">
            {plugin.agents.length > 0 && (
              <span>{plugin.agents.length} agent{plugin.agents.length !== 1 && "s"}</span>
            )}
            {plugin.skills.length > 0 && (
              <span>{plugin.skills.length} skill{plugin.skills.length !== 1 && "s"}</span>
            )}
            {plugin.commands.length > 0 && (
              <span>{plugin.commands.length} cmd{plugin.commands.length !== 1 && "s"}</span>
            )}
          </div>
          <CartButton pluginName={plugin.name} />
        </div>
      </div>
    </article>
  );
}
