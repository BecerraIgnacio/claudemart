import { Suspense } from "react";
import Link from "next/link";
import { FeaturedCard } from "@/components/FeaturedCard";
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
} from "lucide-react";

const typeIcons: Record<ItemType, React.ReactNode> = {
  agent: <Zap className="h-10 w-10 text-orange-400" strokeWidth={1} />,
  skill: <Code className="h-10 w-10 text-blue-400" strokeWidth={1} />,
  plugin: <Puzzle className="h-10 w-10 text-purple-400" strokeWidth={1} />,
  pack: <Package className="h-10 w-10 text-green-400" strokeWidth={1} />,
};

const typeLabels: Record<ItemType, string> = {
  agent: "Agent Node",
  skill: "Skill Protocol",
  plugin: "Plugin Extension",
  pack: "Data Pack",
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
    <div className="px-6 lg:px-10 pb-20 grid grid-cols-1 md:grid-cols-12 gap-10">
      
      {/* Category Sidebar */}
      <div className="hidden md:block col-span-3 space-y-8">
        <div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-primary"></span> Filtering Engine
          </h3>
          <div className="space-y-4">
            <label className="flex items-center gap-3 group cursor-pointer">
              <input type="checkbox" className="rounded-sm bg-surface-container-low border-outline-variant text-primary focus:ring-offset-surface focus:ring-primary" defaultChecked />
              <span className="text-sm text-on-surface group-hover:text-primary transition-colors">Neural Integration</span>
            </label>
            <label className="flex items-center gap-3 group cursor-pointer">
              <input type="checkbox" className="rounded-sm bg-surface-container-low border-outline-variant text-primary focus:ring-offset-surface focus:ring-primary" defaultChecked />
              <span className="text-sm text-on-surface group-hover:text-primary transition-colors">Data Pipelines</span>
            </label>
            <label className="flex items-center gap-3 group cursor-pointer">
              <input type="checkbox" className="rounded-sm bg-surface-container-low border-outline-variant text-primary focus:ring-offset-surface focus:ring-primary" />
              <span className="text-sm text-on-surface group-hover:text-primary transition-colors">UI Toolkits</span>
            </label>
            <label className="flex items-center gap-3 group cursor-pointer">
              <input type="checkbox" className="rounded-sm bg-surface-container-low border-outline-variant text-primary focus:ring-offset-surface focus:ring-primary" />
              <span className="text-sm text-on-surface group-hover:text-primary transition-colors">Auth Protocols</span>
            </label>
            <label className="flex items-center gap-3 group cursor-pointer">
              <input type="checkbox" className="rounded-sm bg-surface-container-low border-outline-variant text-primary focus:ring-offset-surface focus:ring-primary" />
              <span className="text-sm text-on-surface group-hover:text-primary transition-colors">Vector Utils</span>
            </label>
          </div>
        </div>

        <div className="p-5 bg-surface-container-low rounded-xl border border-outline-variant/10">
          <h4 className="text-xs font-bold text-white mb-3">Trending Tags</h4>
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-surface-container-high rounded text-[10px] text-primary-dim border border-primary/20">#LLM-Ops</span>
            <span className="px-2 py-1 bg-surface-container-high rounded text-[10px] text-primary-dim border border-primary/20">#Rust</span>
            <span className="px-2 py-1 bg-surface-container-high rounded text-[10px] text-primary-dim border border-primary/20">#Realtime</span>
            <span className="px-2 py-1 bg-surface-container-high rounded text-[10px] text-primary-dim border border-primary/20">#Wasm</span>
            <span className="px-2 py-1 bg-surface-container-high rounded text-[10px] text-primary-dim border border-primary/20">#Encryption</span>
          </div>
        </div>

        <div className="p-6 rounded-xl border border-primary/10 bg-surface-container-lowest font-mono">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] text-primary">NODE_LOGS</span>
            <span className="material-symbols-outlined text-xs text-on-surface-variant">sync</span>
          </div>
          <div className="space-y-1.5 overflow-hidden h-32 text-[9px] text-on-surface-variant leading-relaxed">
            <p>&gt; Fetching catalog.manifest.json</p>
            <p>&gt; Validating 14,321 checksums...</p>
            <p className="text-primary">&gt; [OK] Core Categories loaded</p>
            <p>&gt; Handshaking with nodes...</p>
            <p>&gt; Connection established (14ms)</p>
            <p className="text-secondary">&gt; Trending data synchronized</p>
          </div>
        </div>
      </div>

      {/* Main Feed */}
      <div className="col-span-1 md:col-span-9 space-y-12">
        {/* Core Categories Bento (Using Featured Items) */}
        <div>
          <h2 className="text-xl font-headline font-bold mb-8 flex items-center gap-3">
            Core Featured Modules
            <span className="h-px flex-grow bg-outline-variant/30"></span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featured.map((item) => (
              <FeaturedCard
                key={item.id}
                slug={item.slug}
                name={item.name}
                type={item.type}
                typeLabel={typeLabels[item.type]}
                description={item.short_description || item.description}
                version="1.0"
                installs={item.install_count}
                maxInstalls={5000}
                icon={typeIcons[item.type]}
                subtitle={`By ${item.author.display_name ?? item.author.username}`}
              />
            ))}
          </div>
        </div>

        {/* Curated Feed: Trending */}
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <h2 className="text-xl font-headline font-bold flex items-center gap-3">
              Curated Feed
              <span className="px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] rounded uppercase font-bold tracking-widest hidden sm:inline-block">Trending Now</span>
            </h2>
            <div className="flex gap-2">
              <Link href="/browse?sort=newest" className="px-4 py-2 bg-surface-container-low text-on-surface-variant text-xs font-bold rounded-lg hover:text-white border border-outline-variant/10 transition-colors">Latest</Link>
              <Link href="/browse" className="px-4 py-2 bg-surface-container-high text-primary text-xs font-bold rounded-lg border border-primary/20 transition-colors">Most Voted</Link>
            </div>
          </div>
          <ItemGrid items={trending} />
        </div>

        {/* Curated Feed: Newest */}
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <h2 className="text-xl font-headline font-bold flex items-center gap-3">
              Network Ingestion
              <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] rounded uppercase font-bold tracking-widest hidden sm:inline-block">Fresh</span>
            </h2>
            <Link href="/browse?sort=newest" className="text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1">
              View All <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </Link>
          </div>
          <ItemGrid items={newest} />
        </div>

        {/* Neural Bundles */}
        {bundles.length > 0 && (
          <div>
             <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-headline font-bold flex items-center gap-3">
                Curated Bundles
                <span className="h-px flex-grow bg-outline-variant/30 hidden sm:block"></span>
              </h2>
              <Link href="/bundles" className="text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1">
                View All <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>
            <BundleGrid bundles={bundles} />
          </div>
        )}
      </div>
    </div>
  )
}

function HomeCatalogFallback() {
  return (
    <div className="px-6 lg:px-10 pb-20 grid grid-cols-1 md:grid-cols-12 gap-10">
      <div className="hidden md:block col-span-3 space-y-8">
        <Skeleton className="h-80 rounded-xl" />
        <Skeleton className="h-40 rounded-xl" />
      </div>
      <div className="col-span-1 md:col-span-9 space-y-12">
        <Skeleton className="h-48 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <section className="relative min-h-[420px] flex flex-col items-center justify-center px-6 lg:px-10 overflow-hidden font-body py-12">
        <div className="absolute inset-0 z-0 opacity-[0.15] mix-blend-screen pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 via-background to-background"></div>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent z-[1]"></div>
        
        <div className="relative z-10 w-full max-w-[800px] text-center">
          <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1]">
            The Archive for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Autonomous Logic</span>
          </h1>
          <p className="text-on-surface-variant text-base sm:text-lg max-w-2xl mx-auto mb-10 font-light px-4">
             Explore verified agents, skills, and data extensions designed to bridge neural networks with production environments.
          </p>
          
          <form action="/browse" method="GET" className="relative w-full glass-panel p-2 rounded-xl border border-white/10 shadow-2xl flex items-center transition-all focus-within:border-primary/50 focus-within:shadow-[0_0_40px_rgba(129,236,255,0.15)] group">
            <span className="material-symbols-outlined text-primary px-3 sm:px-4">hub</span>
            <input
              type="text"
              name="q"
              placeholder="Search for extensions, tags, or neural nodes..."
              className="w-full bg-transparent border-none focus:ring-0 text-white placeholder:text-slate-500 py-3 sm:py-4 text-sm sm:text-lg font-mono outline-none"
            />
            <button type="submit" className="bg-primary text-on-primary-fixed px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold hover:brightness-110 transition-all flex items-center gap-2 shrink-0 text-sm sm:text-base">
              <span className="material-symbols-outlined hidden sm:inline-block">bolt</span>
              Execute
            </button>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-[10px] font-mono text-on-surface-variant px-4">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_6px_#81ecff]"></span> Dynamic Routing</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-secondary rounded-full shadow-[0_0_6px_#af88ff]"></span> 12.4k Nodes</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_6px_#34d399]"></span> System Operational</span>
          </div>
        </div>
      </section>

      <Suspense fallback={<HomeCatalogFallback />}>
        <HomeCatalogSections />
      </Suspense>
    </>
  )
}
