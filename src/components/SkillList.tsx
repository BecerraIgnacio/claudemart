import type { Skill } from "@/types/catalog";

export default function SkillList({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) return null;

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold text-gray-100">
        Skills ({skills.length})
      </h2>
      <div className="space-y-3">
        {skills.map((skill) => (
          <div
            key={skill.sourceFile}
            className="rounded-lg border border-gray-800 bg-gray-900 p-4"
          >
            <div className="mb-1 flex items-center gap-2">
              <h3 className="font-medium text-gray-100">{skill.name}</h3>
              {skill.version && (
                <span className="text-xs text-gray-500">v{skill.version}</span>
              )}
            </div>
            <p className="text-sm text-gray-400">{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
