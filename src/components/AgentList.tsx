import type { Agent } from "@/types/catalog";

const tierStyles: Record<string, string> = {
  opus: "bg-purple-100 text-purple-800",
  sonnet: "bg-blue-100 text-blue-800",
  haiku: "bg-green-100 text-green-800",
  inherit: "bg-gray-100 text-gray-700",
};

export default function AgentList({ agents }: { agents: Agent[] }) {
  if (agents.length === 0) return null;

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold text-gray-900">
        Agents ({agents.length})
      </h2>
      <div className="space-y-3">
        {agents.map((agent) => (
          <div
            key={agent.sourceFile}
            className="rounded-lg border border-gray-200 bg-white p-4"
          >
            <div className="mb-1 flex items-center gap-2">
              <h3 className="font-medium text-gray-900">{agent.name}</h3>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${tierStyles[agent.model] ?? tierStyles.inherit}`}
              >
                {agent.model}
              </span>
            </div>
            <p className="text-sm text-gray-600">{agent.description}</p>
            {agent.tools && agent.tools.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {agent.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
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
