import type { Agent } from "@/types/catalog";

const tierStyles: Record<string, string> = {
  opus: "bg-purple-900/40 text-purple-300",
  sonnet: "bg-blue-900/40 text-blue-300",
  haiku: "bg-green-900/40 text-green-300",
  inherit: "bg-gray-800 text-gray-400",
};

export default function AgentList({ agents }: { agents: Agent[] }) {
  if (agents.length === 0) return null;

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold text-gray-100">
        Agents ({agents.length})
      </h2>
      <div className="space-y-3">
        {agents.map((agent) => (
          <div
            key={agent.sourceFile}
            className="rounded-lg border border-gray-800 bg-gray-900 p-4"
          >
            <div className="mb-1 flex items-center gap-2">
              <h3 className="font-medium text-gray-100">{agent.name}</h3>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${tierStyles[agent.model] ?? tierStyles.inherit}`}
              >
                {agent.model}
              </span>
            </div>
            <p className="text-sm text-gray-400">{agent.description}</p>
            {agent.tools && agent.tools.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {agent.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded bg-gray-800 px-2 py-0.5 text-xs text-gray-400"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
