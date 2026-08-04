"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { NavItemConfig } from "@/config/dashboard-nav";

interface NavItemProps {
  item: NavItemConfig;
  onSelect?: () => void;
}

export function NavItem({ item, onSelect }: NavItemProps) {
  const pathname = usePathname();
  const Icon = item.icon;

  // Active check: exact match for root/dashboard, startsWith for others
  const isActive =
    item.href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname.startsWith(item.href);

  if (item.disabled) {
    return (
      <div
        className={cn(
          "relative flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors opacity-50 cursor-not-allowed text-zinc-500",
          "select-none"
        )}
      >
        <div className="flex items-center gap-3">
          <Icon className="size-4 shrink-0 text-zinc-600" />
          <span className="truncate">{item.title}</span>
        </div>
        {item.badge && (
          <span className="rounded-full bg-white/5 border border-white/5 px-2 py-0.5 text-[10px] font-semibold text-zinc-500">
            {item.badge}
          </span>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onSelect}
      className={cn(
        "group relative flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
        isActive
          ? "text-white font-semibold"
          : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]"
      )}
    >
      {/* Animated active pill indicator */}
      {isActive && (
        <motion.div
          layoutId="sidebarActivePill"
          className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500/15 to-cyan-500/10 border border-violet-500/30 shadow-sm shadow-violet-500/10"
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 flex items-center gap-3">
        <Icon
          className={cn(
            "size-4 shrink-0 transition-colors duration-200",
            isActive
              ? "text-violet-400"
              : "text-zinc-400 group-hover:text-zinc-200"
          )}
        />
        <span className="truncate">{item.title}</span>
      </div>

      {item.badge && (
        <span
          className={cn(
            "relative z-10 rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors",
            item.badgeVariant === "violet"
              ? "bg-violet-500/15 text-violet-300 border border-violet-500/30"
              : item.badgeVariant === "cyan"
              ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
              : "bg-white/5 text-zinc-400 border border-white/5"
          )}
        >
          {item.badge}
        </span>
      )}
    </Link>
  );
}
