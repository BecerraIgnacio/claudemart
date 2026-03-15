import type { Command } from "@/types/catalog";

export default function CommandList({ commands }: { commands: Command[] }) {
  if (commands.length === 0) return null;

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold text-gray-900">
        Commands ({commands.length})
      </h2>
      <div className="space-y-3">
        {commands.map((cmd) => (
          <div
            key={cmd.sourceFile}
            className="rounded-lg border border-gray-200 bg-white p-4"
          >
            <div className="mb-1 flex items-center gap-2">
              <h3 className="font-medium text-gray-900">/{cmd.name}</h3>
              {cmd.argumentHint && (
                <span className="text-xs text-gray-500">
                  {cmd.argumentHint}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600">{cmd.description}</p>
            {cmd.tags && cmd.tags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {cmd.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                  >
                    {tag}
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
