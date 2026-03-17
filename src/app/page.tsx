import { ItemCard } from "@/components/ItemCard";
import { FeaturedCard } from "@/components/FeaturedCard";

const items = [
  {
    name: "FastAPI Pro",
    author: "nacho",
    type: "agent" as const,
    description: "Build high-performance async APIs with FastAPI, SQLAlchemy 2.0, and Pydantic V2.",
    tags: ["python", "api", "backend"],
    votes: 142,
    iconEmoji: "\u26A1",
  },
  {
    name: "React Architect",
    author: "sarah_dev",
    type: "agent" as const,
    description: "Design scalable React applications with modern patterns, hooks, and state management.",
    tags: ["react", "frontend", "typescript"],
    votes: 98,
    iconEmoji: "\u269B\uFE0F",
  },
  {
    name: "Git Workflow",
    author: "marcelo",
    type: "skill" as const,
    description: "Orchestrate git workflows from code review through PR creation with quality gates.",
    tags: ["git", "code-review", "ci-cd"],
    votes: 87,
    iconEmoji: "\uD83D\uDD00",
  },
  {
    name: "Test Automator",
    author: "jess_qa",
    type: "skill" as const,
    description: "Master AI-powered test automation with modern frameworks and self-healing tests.",
    tags: ["testing", "ci-cd"],
    votes: 76,
    iconEmoji: "\uD83E\uDDEA",
  },
  {
    name: "Django ORM",
    author: "carlos",
    type: "plugin" as const,
    description: "Optimize Django queries, manage migrations, and build scalable data layers.",
    tags: ["python", "django", "database"],
    votes: 64,
    iconEmoji: "\uD83C\uDFDB\uFE0F",
  },
  {
    name: "Deploy Kit",
    author: "ops_team",
    type: "plugin" as const,
    description: "Zero-downtime deployments with GitHub Actions, ArgoCD, and progressive delivery.",
    tags: ["devops", "deployment", "ci-cd"],
    votes: 53,
    iconEmoji: "\uD83D\uDE80",
  },
  {
    name: "Python Starter",
    author: "nacho",
    type: "pack" as const,
    description: "Everything you need for Python backend development in one bundle.",
    tags: ["python", "backend", "fullstack"],
    votes: 112,
    iconEmoji: "\uD83D\uDCE6",
  },
  {
    name: "Security Audit",
    author: "sec_lead",
    type: "agent" as const,
    description: "Comprehensive security auditing with OWASP standards and DevSecOps integration.",
    tags: ["security", "devops"],
    votes: 91,
    iconEmoji: "\uD83D\uDD12",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gray-900 dark:bg-gray-100 flex items-center justify-center text-white dark:text-gray-900 text-sm font-bold">
              C
            </div>
            <span className="font-semibold text-gray-900 dark:text-gray-100">Marketplace</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
            <a href="#" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">Browse</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">Bundles</a>
            <button className="rounded-lg bg-gray-900 dark:bg-gray-100 px-4 py-2 text-sm font-medium text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-300 transition-colors">
              Sign in
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Claude Code Marketplace
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500 dark:text-gray-400">
          Discover and install agents, skills, plugins, and packs built by the community. One command to supercharge your workflow.
        </p>
        <div className="mx-auto mt-8 max-w-lg">
          <div className="flex items-center rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 shadow-sm focus-within:border-gray-400 dark:focus-within:border-gray-600 focus-within:ring-2 focus-within:ring-gray-200 dark:focus-within:ring-gray-800 transition-all">
            <svg className="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search agents, skills, plugins..."
              className="w-full bg-transparent text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 outline-none"
            />
          </div>
        </div>

        {/* Type pills */}
        <div className="mt-6 flex items-center justify-center gap-3">
          {(["agent", "skill", "plugin", "pack"] as const).map((t) => (
            <span
              key={t}
              className="rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:border-gray-400 dark:hover:border-gray-500 cursor-pointer transition-colors"
            >
              {t}s
            </span>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <h2 className="text-sm font-medium uppercase tracking-wider text-gray-400 mb-4">Featured</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <FeaturedCard
            name="FastAPI Pro"
            type="agent"
            typeLabel="Agent"
            description="Build high-performance async APIs with FastAPI, SQLAlchemy 2.0, and Pydantic V2. Includes WebSocket support and microservice patterns."
            version="1.2"
            installs={4200}
            maxInstalls={5000}
            iconEmoji={"\u26A1"}
            subtitle="By nacho"
          />
          <FeaturedCard
            name="Python Starter"
            type="pack"
            typeLabel="Pack"
            description="Everything you need for Python backend development. Includes FastAPI Pro, Test Automator, and Deploy Kit bundled together."
            version="2.0"
            installs={3100}
            maxInstalls={5000}
            iconEmoji={"\uD83D\uDCE6"}
            subtitle="5 items included"
          />
        </div>
      </section>

      {/* Trending */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-gray-400">Trending</h2>
          <a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">View all &rarr;</a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <ItemCard key={item.name} {...item} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 py-8">
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between text-sm text-gray-400">
          <span>Claude Code Marketplace</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">GitHub</a>
            <a href="#" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
