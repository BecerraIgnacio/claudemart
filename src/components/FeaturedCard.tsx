import type { ItemType } from "./ItemCard";

export interface FeaturedCardProps {
  name: string;
  type: ItemType;
  typeLabel: string;
  description: string;
  version: string;
  installs: number;
  maxInstalls: number;
  iconEmoji: string;
  subtitle: string;
}

const typeColors: Record<ItemType, string> = {
  agent: "bg-orange-600",
  skill: "bg-blue-600",
  plugin: "bg-purple-600",
  pack: "bg-green-600",
};

export function FeaturedCard({
  name,
  type,
  typeLabel,
  description,
  version,
  installs,
  maxInstalls,
  iconEmoji,
  subtitle,
}: FeaturedCardProps) {
  const pct = Math.round((installs / maxInstalls) * 100);

  return (
    <div className="group flex overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-all hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700">
      {/* Left sidebar */}
      <div className={`flex w-44 shrink-0 flex-col justify-between ${typeColors[type]} p-5 text-white`}>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider opacity-80">{typeLabel}</p>
          <p className="mt-1 text-xl font-bold">{name}</p>
          <div className="mt-2 text-3xl">{iconEmoji}</div>
        </div>
        <p className="text-xs opacity-70">{subtitle}</p>
      </div>

      {/* Right content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">
              Version {version}
            </span>
            <span className="text-xs text-gray-400">
              {installs.toLocaleString()} installs
            </span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{description}</p>
        </div>

        <div className="mt-4 flex items-end justify-between">
          {/* Progress bar */}
          <div className="flex-1 mr-4">
            <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                className={`h-1.5 rounded-full ${typeColors[type]} transition-all`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-gray-400">{pct}% of goal</p>
          </div>

          <button className="rounded-lg bg-gray-900 dark:bg-gray-100 px-4 py-2 text-sm font-medium text-white dark:text-gray-900 transition-colors hover:bg-gray-700 dark:hover:bg-gray-300">
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}
