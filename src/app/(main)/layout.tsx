import Link from "next/link";
import { CompareBar } from "@/components/compare-bar";
import { MainNav } from "@/components/main-nav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <MainNav />

      {children}

      {/* Compare floating bar */}
      <CompareBar />

      {/* Footer */}
      <footer className="border-t border-border bg-background py-8">
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between text-sm text-muted-foreground">
          <span>Claude Code Marketplace</span>
          <div className="flex gap-4">
            <Link href="/timeline" className="hover:text-foreground transition-colors">Timeline</Link>
            <Link href="/changelog" className="hover:text-foreground transition-colors">Changelog</Link>
            <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
            <a href="#" className="hover:text-foreground transition-colors">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
