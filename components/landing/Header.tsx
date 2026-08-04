"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronRight, LayoutDashboard } from "lucide-react";
import { useAuth } from "@clerk/nextjs";
import { GitHubIcon } from "@/components/icons/github";
import { UserMenu } from "@/components/auth/UserMenu";
import { NAV_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isSignedIn, isLoaded } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile nav is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "glass-strong shadow-[0_1px_0_oklch(1_0_0/6%)]"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500">
            <span className="text-sm font-bold text-white">V</span>
          </div>
          <span className="text-lg font-semibold text-white tracking-tight">
            Veodit
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm text-zinc-400 transition-colors hover:text-white rounded-lg hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Right Auth Navigation */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="https://github.com/superezzdev/Veodit"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:text-white hover:bg-white/5"
          >
            <GitHubIcon className="size-4" />
            <span>GitHub</span>
          </Link>

          {isLoaded && !isSignedIn && (
            <>
              <Link
                href="/sign-in"
                className="text-sm text-zinc-400 transition-colors hover:text-white px-3 py-2"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-1 h-9 rounded-xl bg-white px-4 text-sm font-medium text-zinc-950 hover:bg-zinc-200 transition-all duration-200"
              >
                Get Started
                <ChevronRight className="size-3.5" />
              </Link>
            </>
          )}

          {isLoaded && isSignedIn && (
            <>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/15 transition-all border border-white/10"
              >
                <LayoutDashboard className="size-3.5 text-violet-400" />
                Dashboard
              </Link>
              <UserMenu />
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex items-center justify-center rounded-lg p-2 text-zinc-400 transition-colors hover:text-white md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-16 border-t border-white/5 bg-zinc-950/98 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-base text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}

              <div className="mt-4 flex flex-col gap-3 border-t border-white/5 pt-4">
                <Link
                  href="https://github.com/superezzdev/Veodit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-base text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  <GitHubIcon className="size-4" />
                  GitHub
                </Link>

                {isLoaded && !isSignedIn && (
                  <>
                    <Link
                      href="/sign-in"
                      className="rounded-xl px-4 py-3 text-base text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                      onClick={() => setMobileOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/sign-up"
                      className="inline-flex items-center justify-center gap-1 h-11 w-full rounded-xl bg-white text-base font-medium text-zinc-950 hover:bg-zinc-200"
                      onClick={() => setMobileOpen(false)}
                    >
                      Get Started
                      <ChevronRight className="size-4 ml-1" />
                    </Link>
                  </>
                )}

                {isLoaded && isSignedIn && (
                  <>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 rounded-xl px-4 py-3 text-base text-white bg-white/10 font-medium"
                      onClick={() => setMobileOpen(false)}
                    >
                      <LayoutDashboard className="size-4 text-violet-400" />
                      Dashboard
                    </Link>
                    <div className="px-4 py-2 flex items-center justify-between">
                      <span className="text-sm text-zinc-400">Account</span>
                      <UserMenu />
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
