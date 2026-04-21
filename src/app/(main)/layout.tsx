import Link from "next/link";
import { CompareBar } from "@/components/compare-bar";
import { MainNav } from "@/components/main-nav";
import { SideNav } from "@/components/side-nav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-surface text-on-surface">
      <MainNav />
      <SideNav />

      <main className="lg:pl-64 pt-16 min-h-screen">
        {children}
      </main>

      {/* Compare floating bar */}
      <CompareBar />

      {/* Version Terminal Footer */}
      <footer className="lg:pl-64 border-t border-white/5 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-10 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4 sm:gap-6 font-mono text-[10px] text-on-surface-variant flex-wrap">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span> Service: Online</span>
            <span>Latent Node: 142.0.4.1</span>
            <span>Environment: Production</span>
          </div>
          <div className="flex items-center gap-6 sm:gap-8">
            <Link href="/terms" className="text-[10px] uppercase font-bold text-slate-500 hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="text-[10px] uppercase font-bold text-slate-500 hover:text-white transition-colors">Privacy Manifest</Link>
            <div className="text-[10px] font-bold text-on-surface-variant hidden sm:block">© 2024 NEURAL CORPS</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
