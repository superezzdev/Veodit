"use client";

import Link from "next/link";
import { useUser, useClerk } from "@clerk/nextjs";
import { User, Settings, LogOut, ChevronsUpDown } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getUserDisplayName, getUserPrimaryEmail } from "@/lib/clerk";

export function SidebarUser() {
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();

  const displayName = isLoaded ? getUserDisplayName(user) : "Creator";
  const primaryEmail = isLoaded ? getUserPrimaryEmail(user) : "";
  const avatarUrl = user?.imageUrl || "";
  const userInitials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="flex flex-col gap-2 p-3 border-t border-white/5 bg-zinc-950/60">
      {/* User Quick Settings Link */}
      <Link
        href="/settings"
        className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors group"
      >
        <Settings className="size-4 shrink-0 text-zinc-400 group-hover:text-zinc-200" />
        <span>Settings</span>
      </Link>

      {/* User Profile Card & Dropdown Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="User account menu"
          className="flex w-full items-center justify-between gap-3 rounded-xl p-2 text-left text-sm hover:bg-white/5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Avatar className="size-9 ring-1 ring-white/10 shrink-0">
              <AvatarImage src={avatarUrl} alt={displayName} />
              <AvatarFallback className="bg-gradient-to-br from-violet-600 to-cyan-600 text-white font-semibold text-xs">
                {userInitials || "V"}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col min-w-0">
              <span className="truncate text-sm font-semibold text-white">
                {displayName}
              </span>
              <span className="truncate text-xs text-zinc-400">
                {primaryEmail || "Authenticated User"}
              </span>
            </div>
          </div>
          <ChevronsUpDown className="size-4 shrink-0 text-zinc-500" />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          side="top"
          sideOffset={8}
          className="w-60 glass border border-white/10 shadow-xl shadow-black/50 p-1.5"
        >
          <DropdownMenuLabel className="px-2 py-1.5">
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-medium text-white">{displayName}</p>
              <p className="text-xs font-normal text-zinc-400 truncate">
                {primaryEmail}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-white/5" />
          <DropdownMenuGroup>
            <DropdownMenuItem
              render={<Link href="/profile" className="flex items-center gap-2 w-full text-zinc-200 hover:text-white" />}
            >
              <User className="size-4 text-cyan-400" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              render={<Link href="/settings" className="flex items-center gap-2 w-full text-zinc-200 hover:text-white" />}
            >
              <Settings className="size-4 text-violet-400" />
              <span>Settings</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator className="bg-white/5" />
          <DropdownMenuItem
            onClick={() => signOut({ redirectUrl: "/" })}
            className="flex items-center gap-2 text-rose-400 hover:text-rose-300 focus:text-rose-300 cursor-pointer"
          >
            <LogOut className="size-4" />
            <span>Sign Out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
