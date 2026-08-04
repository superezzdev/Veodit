"use client";

import Link from "next/link";
import { SidebarNav } from "./sidebar-nav";
import { SidebarUser } from "./sidebar-user";
import { mainNavGroup, futureToolsNavGroup } from "@/config/dashboard-nav";

interface SidebarProps {
  className?: string;
  onSelectNavItem?: () => void;
}

export function Sidebar({ className, onSelectNavItem }: SidebarProps) {
  return (
    <aside
      className={`flex h-full w-64 flex-col border-r border-white/5 bg-zinc-950/80 backdrop-blur-xl ${className || ""}`}
    >
      {/* Sidebar Header / Brand */}
      <div className="flex h-16 items-center border-b border-white/5 px-5">
        <Link
          href="/dashboard"
          onClick={onSelectNavItem}
          className="flex items-center gap-3 group transition-transform active:scale-95"
        >
          <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 shadow-md shadow-violet-500/20 group-hover:shadow-violet-500/30 transition-all">
            <span className="text-base font-bold text-white">🎬</span>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold text-white tracking-tight leading-none group-hover:text-violet-300 transition-colors">
              veodit
            </span>
            <span className="text-[10px] font-medium text-zinc-400 leading-tight mt-0.5">
              Open Source AI Video Editor
            </span>
          </div>
        </Link>
      </div>

      {/* Sidebar Navigation */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10">
        <SidebarNav
          groups={[mainNavGroup, futureToolsNavGroup]}
          onSelect={onSelectNavItem}
        />
      </div>

      {/* Sidebar User Footer */}
      <SidebarUser />
    </aside>
  );
}
