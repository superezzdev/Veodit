"use client";

import { UserButton } from "@clerk/nextjs";
import { LayoutDashboard, User, Settings } from "lucide-react";

export function UserMenu() {
  return (
    <UserButton
      appearance={{
        elements: {
          avatarBox:
            "size-9 rounded-full ring-2 ring-violet-500/30 transition-all hover:ring-violet-500/60",
          userButtonPopoverCard:
            "glass border border-white/10 shadow-2xl shadow-violet-500/10 backdrop-blur-2xl bg-zinc-950/95",
          userButtonPopoverFooter: "hidden",
        },
      }}
    >
      <UserButton.MenuItems>
        <UserButton.Link
          label="Dashboard"
          labelIcon={<LayoutDashboard className="size-4 text-violet-400" />}
          href="/dashboard"
        />
        <UserButton.Link
          label="Profile"
          labelIcon={<User className="size-4 text-cyan-400" />}
          href="/profile"
        />
        <UserButton.Link
          label="Settings"
          labelIcon={<Settings className="size-4 text-zinc-400" />}
          href="/settings"
        />
      </UserButton.MenuItems>
    </UserButton>
  );
}
