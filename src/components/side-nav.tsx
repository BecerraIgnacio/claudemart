"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/browse", label: "Catalog", icon: "grid_view" },
  { href: "/bundles", label: "Bundles", icon: "package_2" },
  { href: "/ai-search", label: "Pro Search", icon: "search_check" },
  { href: "/community", label: "Community", icon: "group" },
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/publish", label: "Publish", icon: "upload_file" },
]

export function SideNav() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/") return pathname === href
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 pt-16 flex-col border-r border-white/5 bg-surface-container-low font-body text-sm antialiased z-40 hidden lg:flex">
      <div className="px-6 py-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-on-primary-fixed">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
          </div>
          <div>
            <div className="text-lg font-black text-white tracking-widest uppercase font-headline">Neural Shell</div>
            <div className="text-[10px] text-on-surface-variant uppercase tracking-tighter">v2.4.0-stable</div>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const active = isActive(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 transition-all duration-300 active:translate-x-1",
                active 
                  ? "bg-white/5 text-primary border-r-2 border-primary" 
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <span className="material-symbols-outlined text-xl" style={active ? { fontVariationSettings: "'FILL' 1" } : {}}>
                {item.icon}
              </span>
              <span className={cn(active ? "font-medium" : "")}>{item.label}</span>
            </Link>
          )
        })}
      </nav>
      
      <div className="p-4 mt-auto">
        <Link href="/pricing" className="block w-full py-3 bg-gradient-to-br from-primary to-primary-dim text-on-primary-fixed font-bold rounded-md text-xs uppercase tracking-widest text-center shadow-lg shadow-primary/10 hover:brightness-110 transition-all">
          Upgrade to Pro
        </Link>
        <div className="mt-6 flex flex-col gap-2">
          <a className="flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-white transition-colors" href="#">
            <span className="material-symbols-outlined text-lg">help_outline</span>
            <span>Support</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-white transition-colors" href="#">
            <span className="material-symbols-outlined text-lg">chat_bubble_outline</span>
            <span>Feedback</span>
          </a>
        </div>
      </div>
    </aside>
  )
}
