"use client";

import { useState } from "react";
import Link from "next/link";
import { AtSign, MessageCircle, ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/github";
import { Button } from "@/components/ui/button";
import { FOOTER_SECTIONS } from "@/constants";

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="relative border-t border-white/5">
      {/* Gradient top accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div className="lg:pr-8">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500">
                <span className="text-sm font-bold text-white">V</span>
              </div>
              <span className="text-lg font-semibold text-white tracking-tight">
                Veodit
              </span>
            </Link>
            <p className="text-sm text-zinc-500 leading-relaxed mb-6 max-w-xs">
              Open-source AI video editor. Transform long-form videos into
              viral short-form content for every platform.
            </p>

            {/* Newsletter */}
            <div className="space-y-2">
              <label
                htmlFor="footer-email"
                className="text-xs font-medium text-zinc-400"
              >
                Stay updated
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-9 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20"
                />
                <Button
                  className="h-9 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white transition-all text-sm px-3"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://github.com/superezzdev/Veodit"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/5 bg-white/[0.03] text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-white"
                aria-label="GitHub"
              >
                <GitHubIcon className="size-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/5 bg-white/[0.03] text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-white"
                aria-label="Discord"
              >
                <MessageCircle className="size-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/5 bg-white/[0.03] text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-white"
                aria-label="Twitter"
              >
                <AtSign className="size-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-white mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Veodit. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-xs text-zinc-600 transition-colors hover:text-zinc-400"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-xs text-zinc-600 transition-colors hover:text-zinc-400"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="text-xs text-zinc-600 transition-colors hover:text-zinc-400"
            >
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
