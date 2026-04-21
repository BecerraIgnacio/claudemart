import Link from "next/link";
import { getPluginByName, getPluginNames } from "@/lib/catalog";
import { notFound } from "next/navigation";
import AgentList from "@/components/AgentList";
import SkillList from "@/components/SkillList";
import CommandList from "@/components/CommandList";
import InstallCommand from "@/components/InstallCommand";
import CartButton from "@/components/CartButton";

export function generateStaticParams() {
  return getPluginNames().map((name) => ({ name }));
}

export default async function PluginPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const plugin = getPluginByName(name);

  if (!plugin) {
    notFound();
  }

  return (
    <div className="space-y-8">
      {/* Back navigation */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-400 transition-colors hover:text-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        &larr; Back to explorer
      </Link>

      {/* Header */}
      <div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <h1 className="text-2xl font-bold text-gray-100 sm:text-3xl">{plugin.name}</h1>
          <span className="shrink-0 self-start rounded-full bg-gray-800 px-3 py-1 text-sm font-medium text-gray-400">
            v{plugin.version}
          </span>
        </div>
        <p className="mt-2 text-gray-400">{plugin.description}</p>

        {/* Metadata */}
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <div className="flex gap-1.5">
            <dt className="font-medium text-gray-500">Category</dt>
            <dd className="rounded-full bg-blue-900/30 px-2.5 py-0.5 text-xs font-medium text-blue-400">
              {plugin.category}
            </dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-medium text-gray-500">Author</dt>
            <dd className="text-gray-100">{plugin.author.name}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-medium text-gray-500">License</dt>
            <dd className="text-gray-100">{plugin.license}</dd>
          </div>
        </dl>
      </div>

      {/* Cart button */}
      <CartButton pluginName={plugin.name} size="md" />

      {/* Install command */}
      <InstallCommand command={plugin.installCommand} />

      {/* Entity lists */}
      <AgentList agents={plugin.agents} />
      <SkillList skills={plugin.skills} />
      <CommandList commands={plugin.commands} />

      {/* Empty state */}
      {plugin.agents.length === 0 &&
        plugin.skills.length === 0 &&
        plugin.commands.length === 0 && (
          <p className="text-sm text-gray-400">
            This plugin has no agents, skills, or commands listed.
          </p>
        )}
    </div>
  );
}
