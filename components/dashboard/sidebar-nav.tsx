"use client";

import { NavItem } from "./nav-item";
import { allNavGroups, type NavGroupConfig } from "@/config/dashboard-nav";

interface SidebarNavProps {
  groups?: NavGroupConfig[];
  onSelect?: () => void;
}

export function SidebarNav({ groups = allNavGroups, onSelect }: SidebarNavProps) {
  return (
    <nav className="flex flex-col gap-6 px-3 py-4" aria-label="Sidebar Navigation">
      {groups.map((group, idx) => (
        <div key={group.groupLabel || idx} className="flex flex-col gap-1.5">
          {group.groupLabel && (
            <h3 className="px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {group.groupLabel}
            </h3>
          )}
          <div className="flex flex-col gap-1">
            {group.items.map((item) => (
              <NavItem key={item.href} item={item} onSelect={onSelect} />
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}
