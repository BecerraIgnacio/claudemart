import Image from "next/image";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getUserById } from "@/lib/supabase/queries/users";
import { AuthButton } from "@/components/auth-button";
import { UserMenu } from "@/components/user-menu";
import { StackDrawer } from "@/components/stack-drawer";
import { CompareBar } from "@/components/compare-bar";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();
  const user = authUser ? await getUserById(supabase, authUser.id) : null;

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="relative z-10 border-b border-border bg-background/80 backdrop-blur-sm sticky top-0">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-1">
            <Image src="/logo.svg" alt="claudemart logo" width={32} height={32} className="rounded-lg" />
            <span className="font-bold text-lg">
              <span className="text-orange-500">Claude</span>
              <span className="text-foreground">mart</span>
            </span>
          </Link>
          <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/browse" className="hover:text-foreground transition-colors">Browse</Link>
            <Link href="/bundles" className="hover:text-foreground transition-colors">Bundles</Link>
            <Link href="/ai-search" className="hover:text-orange-400 transition-colors">AI Search</Link>
            <Link href="/pricing" className="hover:text-foreground transition-colors">PRO</Link>
            <StackDrawer />
            {user ? <UserMenu user={user} /> : <AuthButton />}
          </div>
        </div>
      </nav>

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
