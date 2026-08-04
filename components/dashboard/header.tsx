"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, Search, Bell, Sparkles, Command } from "lucide-react";
import { getPageMetadata } from "@/config/dashboard-nav";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { UserMenu } from "@/components/auth/UserMenu";

interface HeaderProps {
  onOpenMobileSidebar: () => void;
}

export function Header({ onOpenMobileSidebar }: HeaderProps) {
  const pathname = usePathname();
  const metadata = getPageMetadata(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-white/5 bg-[#09090b]/80 px-4 md:px-6 backdrop-blur-xl transition-all">
      {/* Left side: Hamburger (mobile) + Page Title / Breadcrumb */}
      <div className="flex items-center gap-3 md:gap-4">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open mobile menu"
          className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white lg:hidden transition-colors outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50"
        >
          <Menu className="size-5" />
        </button>

        <div className="flex flex-col">
          {/* Breadcrumb Navigation */}
          <Breadcrumb className="hidden sm:block">
            <BreadcrumbList className="text-xs text-zinc-400">
              {metadata.breadcrumb.map((crumb, idx) => {
                const isLast = idx === metadata.breadcrumb.length - 1;
                return (
                  <div key={crumb.label} className="flex items-center gap-1.5">
                    <BreadcrumbItem>
                      {crumb.href && !isLast ? (
                        <BreadcrumbLink
                          href={crumb.href}
                          className="hover:text-violet-400 transition-colors text-zinc-400"
                        >
                          {crumb.label}
                        </BreadcrumbLink>
                      ) : (
                        <BreadcrumbPage className="text-white font-medium">
                          {crumb.label}
                        </BreadcrumbPage>
                      )}
                    </BreadcrumbItem>
                    {!isLast && <BreadcrumbSeparator className="text-zinc-600" />}
                  </div>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>

          {/* Current Page Title */}
          <h1 className="text-lg md:text-xl font-bold text-white tracking-tight leading-tight">
            {metadata.title}
          </h1>
        </div>
      </div>

      {/* Right side: Search, Notifications, Quick Action CTA, User Avatar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search Placeholder Button */}
        <button
          type="button"
          onClick={() => alert("Search functionality coming soon! Shortcut: Cmd + K")}
          className="hidden md:flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-400 hover:bg-white/10 hover:text-white transition-all outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50"
        >
          <Search className="size-3.5 text-zinc-400" />
          <span>Search tools & videos...</span>
          <kbd className="pointer-events-none hidden lg:inline-flex items-center gap-0.5 rounded border border-white/10 bg-zinc-900 px-1.5 font-mono text-[10px] font-medium text-zinc-400">
            <Command className="size-2.5" /> K
          </kbd>
        </button>

        {/* Search Icon button for mobile/tablet */}
        <button
          type="button"
          onClick={() => alert("Search functionality coming soon!")}
          aria-label="Search"
          className="flex md:hidden size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Search className="size-4" />
        </button>

        {/* Notifications Placeholder Button */}
        <button
          type="button"
          onClick={() => alert("No new notifications")}
          aria-label="Notifications"
          className="relative flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50"
        >
          <Bell className="size-4" />
          <span className="absolute top-2 right-2 size-2 rounded-full bg-violet-500 ring-2 ring-[#09090b]" />
        </button>

        {/* Quick CTA button */}
        <Link
          href="/dashboard#upload"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition-all shadow-md shadow-violet-500/20 active:scale-95"
        >
          <Sparkles className="size-3.5" />
          <span>New Video</span>
        </Link>

        {/* User Avatar Menu */}
        <div className="pl-1 border-l border-white/5">
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
