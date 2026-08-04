"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SignUpButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export function SignUpButton({ className, children }: SignUpButtonProps) {
  return (
    <Link
      href="/sign-up"
      className={cn(
        "inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-zinc-200 transition-all duration-200 shadow-md shadow-white/5",
        className
      )}
    >
      {children || (
        <>
          Get Started
          <ChevronRight className="size-3.5 ml-0.5" />
        </>
      )}
    </Link>
  );
}
