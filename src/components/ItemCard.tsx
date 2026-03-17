export type ItemType = "agent" | "skill" | "plugin" | "pack";

export interface ItemCardProps {
  name: string;
  author: string;
  type: ItemType;
  description: string;
  tags: string[];
  votes: number;
  iconEmoji: string;
}

const typeColors: Record<ItemType, { bg: string; text: string; dot: string; darkBg: string; darkText: string }> = {
  agent: { bg: "bg-orange-50", text: "text-orange-700", dot: "bg-orange-400", darkBg: "dark:bg-orange-950", darkText: "dark:text-orange-300" },
  skill: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-400", darkBg: "dark:bg-blue-950", darkText: "dark:text-blue-300" },
  plugin: { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-400", darkBg: "dark:bg-purple-950", darkText: "dark:text-purple-300" },
  pack: { bg: "bg-green-50", text: "text-green-700", dot: "bg-green-400", darkBg: "dark:bg-green-950", darkText: "dark:text-green-300" },
};

export function ItemCard({ name, author, type, description, tags, votes, iconEmoji }: ItemCardProps) {
  const colors = typeColors[type];

  return (
    <div className="group relative rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 transition-all hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700 hover:-translate-y-0.5 cursor-pointer">
      {/* Top row: icon + type dots */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-2xl">
          {iconEmoji}
        </div>
        <div className="flex items-center gap-1">
          <span className={`h-2.5 w-2.5 rounded-full ${colors.dot}`} />
          <span className={`h-2.5 w-2.5 rounded-full ${colors.dot} opacity-60`} />
          <span className={`h-2.5 w-2.5 rounded-full ${colors.dot} opacity-30`} />
        </div>
      </div>

      {/* Author */}
      <div className="flex items-center gap-2 mb-3">
        <div className="h-5 w-5 rounded-full bg-gray-300 dark:bg-gray-700" />
        <span className="text-sm text-gray-500 dark:text-gray-400">{author}</span>
      </div>

      {/* Headline */}
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">{name}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">{description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors.bg} ${colors.text} ${colors.darkBg} ${colors.darkText}`}>
          {type}
        </span>
        {tags.slice(0, 3).map((tag) => (
          <span key={tag} className="inline-flex items-center rounded-full border border-gray-200 dark:border-gray-700 px-2.5 py-0.5 text-xs text-gray-600 dark:text-gray-400">
            {tag}
          </span>
        ))}
      </div>

      {/* Bottom row: votes + add button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm text-gray-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
          {votes}
        </div>
        <button className="rounded-lg bg-gray-900 dark:bg-gray-100 px-3 py-1.5 text-xs font-medium text-white dark:text-gray-900 transition-all hover:bg-gray-700 dark:hover:bg-gray-300 opacity-0 group-hover:opacity-100">
          + Add
        </button>
      </div>
    </div>
  );
}
