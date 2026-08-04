"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Sidebar } from "./sidebar";

interface MobileSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileSidebar({ open, onOpenChange }: MobileSidebarProps) {
  const pathname = usePathname();

  // Automatically close mobile sidebar on route change
  useEffect(() => {
    if (open) {
      onOpenChange(false);
    }
  }, [pathname, open, onOpenChange]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="p-0 w-72 bg-zinc-950 border-r border-white/10 text-white"
      >
        <SheetTitle className="sr-only">Dashboard Navigation Menu</SheetTitle>
        <SheetDescription className="sr-only">
          Mobile navigation menu for veodit dashboard features and user settings.
        </SheetDescription>
        <Sidebar
          className="w-full border-r-0"
          onSelectNavItem={() => onOpenChange(false)}
        />
      </SheetContent>
    </Sheet>
  );
}
