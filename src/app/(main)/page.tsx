import { Suspense } from "react";
import Link from "next/link";
import { FeaturedCard } from "@/components/FeaturedCard";
import { HeroBackground } from "@/components/HeroBackground";
import { ItemGrid } from "@/components/ItemGrid";
import type { ItemType } from "@/types";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getTrendingItems, getNewestItems } from "@/lib/supabase/queries/items";
import { getBundles } from "@/lib/supabase/queries/bundles";
import { BundleGrid } from "@/components/bundle-grid";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Zap,
  Code,
  Puzzle,
  Package,
  Search,
} from "lucide-react";

const typeIcons: Record<ItemType, React.ReactNode> = {
  agent: <Zap className="h-8 w-8" />,
  skill: <Code className="h-8 w-8" />,
  plugin: <Puzzle className="h-8 w-8" />,
  pack: <Package className="h-8 w-8" />,
};

const typeLabels: Record<ItemType, string> = {
  agent: "Agent",
  skill: "Skill",
  plugin: "Plugin",
  pack: "Pack",
};

async function HomeCatalogSections() {
  const supabase = await createServerSupabaseClient();
  const [trending, newest, { bundles }] = await Promise.all([
    getTrendingItems(supabase, 8),
    getNewestItems(supabase, 8),
    getBundles(supabase, { limit: 3 }),
  ]);

  const featured = trending.slice(0, 2);

  return (
    <>
      {/* Featured */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">Featured</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((item) => (
            <FeaturedCard
              key={item.id}
              name={item.name}
              type={item.type}
              typeLabel={typeLabels[item.type]}
              description={item.description}
              version="1.0"
              installs={item.install_count}
              maxInstalls={5000}
              icon={typeIcons[item.type]}
              subtitle={`By ${item.author.display_name ?? item.author.username}`}
            />
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Trending</h2>
          <Link href="/browse" className="text-sm text-muted-foreground hover:text-foreground transition-colors">View all &rarr;</Link>
        </div>
        <ItemGrid items={trending} />
      </section>

      {/* Newest */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Newest</h2>
          <Link href="/browse?sort=newest" className="text-sm text-muted-foreground hover:text-foreground transition-colors">View all &rarr;</Link>
        </div>
        <ItemGrid items={newest} />
      </section>

      {/* Featured Bundles */}
      {bundles.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Featured Bundles</h2>
            <Link href="/bundles" className="text-sm text-muted-foreground hover:text-foreground transition-colors">View all &rarr;</Link>
          </div>
          <BundleGrid bundles={bundles} />
        </section>
      )}
    </>
  )
}

function HomeCatalogFallback() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <Skeleton className="mb-4 h-4 w-20" />
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-56 rounded-2xl" />
          <Skeleton className="h-56 rounded-2xl" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <div className="mb-4 flex items-center justify-between">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={`trending-${index}`} className="h-72 rounded-2xl" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-4 flex items-center justify-between">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={`newest-${index}`} className="h-72 rounded-2xl" />
          ))}
        </div>
      </section>
    </>
  )
}

export default function Home() {
  return (
    <>
      <HeroBackground />
      <section className="relative z-[1]">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-foreground">
            Claude Code Marketplace
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Discover and install agents, skills, plugins, and packs built by the community. One command to supercharge your workflow.
          </p>
          <form action="/browse" method="GET" className="mx-auto mt-8 max-w-lg">
            <div className="flex items-center rounded-xl border border-border bg-card/90 backdrop-blur-sm px-4 py-3 shadow-sm focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20 transition-all">
              <Search className="h-5 w-5 text-muted-foreground mr-3 shrink-0" />
              <input
                type="text"
                name="q"
                placeholder="Search agents, skills, plugins..."
                className="w-full bg-transparent text-sm text-foreground placeholder-muted-foreground outline-none"
              />
            </div>
          </form>

          <div className="mt-6 flex items-center justify-center gap-3">
            {(["agent", "skill", "plugin", "pack"] as const).map((t) => (
              <Link
                key={t}
                href={`/browse?type=${t}`}
                className="rounded-full border border-border bg-card/90 backdrop-blur-sm px-4 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:border-ring/50 cursor-pointer transition-colors"
              >
                {t}s
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={<HomeCatalogFallback />}>
        <HomeCatalogSections />
      </Suspense>
    </>
  )
}
