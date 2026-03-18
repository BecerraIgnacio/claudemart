import { redirect } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { getUserById } from '@/lib/supabase/queries/users'
import { UserMenu } from '@/components/user-menu'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createServerSupabaseClient()
  const { data: { user: authUser } } = await supabase.auth.getUser()

  if (!authUser) {
    redirect('/')
  }

  const user = await getUserById(supabase, authUser.id)

  return (
    <div className="relative min-h-screen bg-background text-foreground">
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
            <Link href="/publish" className="hover:text-foreground transition-colors">Publish</Link>
            {user && <UserMenu user={user} />}
          </div>
        </div>
      </nav>

      {children}
    </div>
  )
}
