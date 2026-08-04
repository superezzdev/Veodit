"use client";

import Link from "next/link";
import { LogIn } from "lucide-react";
import { cn } from "@/lib/utils";

interface SignInButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export function SignInButton({ className, children }: SignInButtonProps) {
  return (
    <Link
      href="/sign-in"
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white",
        className
      )}
    >
      {children || (
        <>
          <LogIn className="size-4 mr-1.5" />
          Sign In
        </>
      )}
    </Link>
  );
}
