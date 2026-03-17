import { FeaturedCard } from "@/components/FeaturedCard";
import { HeroBackground } from "@/components/HeroBackground";
import { ItemGrid } from "@/components/ItemGrid";
import {
  Zap,
  Blocks,
  GitBranch,
  FlaskConical,
  Database,
  Rocket,
  Package,
  ShieldCheck,
  Search,
} from "lucide-react";

const items = [
  {
    name: "FastAPI Pro",
    author: "nacho",
    type: "agent" as const,
    description: "Build high-performance async APIs with FastAPI, SQLAlchemy 2.0, and Pydantic V2.",
    tags: ["python", "api", "backend"],
    votes: 142,
    icon: <Zap className="h-6 w-6" />,
  },
  {
    name: "React Architect",
    author: "sarah_dev",
    type: "agent" as const,
    description: "Design scalable React applications with modern patterns, hooks, and state management.",
    tags: ["react", "frontend", "typescript"],
    votes: 98,
    icon: <Blocks className="h-6 w-6" />,
  },
  {
    name: "Git Workflow",
    author: "marcelo",
    type: "skill" as const,
    description: "Orchestrate git workflows from code review through PR creation with quality gates.",
    tags: ["git", "code-review", "ci-cd"],
    votes: 87,
    icon: <GitBranch className="h-6 w-6" />,
  },
  {
    name: "Test Automator",
    author: "jess_qa",
    type: "skill" as const,
    description: "Master AI-powered test automation with modern frameworks and self-healing tests.",
    tags: ["testing", "ci-cd"],
    votes: 76,
    icon: <FlaskConical className="h-6 w-6" />,
  },
  {
    name: "Django ORM",
    author: "carlos",
    type: "plugin" as const,
    description: "Optimize Django queries, manage migrations, and build scalable data layers.",
    tags: ["python", "django", "database"],
    votes: 64,
    icon: <Database className="h-6 w-6" />,
  },
  {
    name: "Deploy Kit",
    author: "ops_team",
    type: "plugin" as const,
    description: "Zero-downtime deployments with GitHub Actions, ArgoCD, and progressive delivery.",
    tags: ["devops", "deployment", "ci-cd"],
    votes: 53,
    icon: <Rocket className="h-6 w-6" />,
  },
  {
    name: "Python Starter",
    author: "nacho",
    type: "pack" as const,
    description: "Everything you need for Python backend development in one bundle.",
    tags: ["python", "backend", "fullstack"],
    votes: 112,
    icon: <Package className="h-6 w-6" />,
  },
  {
    name: "Security Audit",
    author: "sec_lead",
    type: "agent" as const,
    description: "Comprehensive security auditing with OWASP standards and DevSecOps integration.",
    tags: ["security", "devops"],
    votes: 91,
    icon: <ShieldCheck className="h-6 w-6" />,
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <HeroBackground />
      {/* Nav */}
      <nav className="relative z-10 border-b border-border bg-background/80 backdrop-blur-sm sticky top-0">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-1">
            <img src="/logo.svg" alt="claudemart logo" className="h-8 w-8 rounded-lg" />
            <span className="font-bold text-lg"><span className="text-orange-500">Claude</span><span className="text-foreground">mart</span></span>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Browse</a>
            <a href="#" className="hover:text-foreground transition-colors">Bundles</a>
            <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80 transition-colors">
              Sign in
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-[1]">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-foreground">
            Claude Code Marketplace
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Discover and install agents, skills, plugins, and packs built by the community. One command to supercharge your workflow.
          </p>
          <div className="mx-auto mt-8 max-w-lg">
            <div className="flex items-center rounded-xl border border-border bg-card/90 backdrop-blur-sm px-4 py-3 shadow-sm focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20 transition-all">
              <Search className="h-5 w-5 text-muted-foreground mr-3 shrink-0" />
              <input
                type="text"
                placeholder="Search agents, skills, plugins..."
                className="w-full bg-transparent text-sm text-foreground placeholder-muted-foreground outline-none"
              />
            </div>
          </div>

          {/* Type pills */}
          <div className="mt-6 flex items-center justify-center gap-3">
            {(["agent", "skill", "plugin", "pack"] as const).map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-card/90 backdrop-blur-sm px-4 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:border-ring/50 cursor-pointer transition-colors"
              >
                {t}s
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">Featured</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <FeaturedCard
            name="FastAPI Pro"
            type="agent"
            typeLabel="Agent"
            description="Build high-performance async APIs with FastAPI, SQLAlchemy 2.0, and Pydantic V2. Includes WebSocket support and microservice patterns."
            version="1.2"
            installs={4200}
            maxInstalls={5000}
            icon={<Zap className="h-8 w-8" />}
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
            icon={<Package className="h-8 w-8" />}
            subtitle="5 items included"
          />
        </div>
      </section>

      {/* Trending */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Trending</h2>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">View all &rarr;</a>
        </div>
        <ItemGrid items={items} />
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-8">
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between text-sm text-muted-foreground">
          <span>Claude Code Marketplace</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
            <a href="#" className="hover:text-foreground transition-colors">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
