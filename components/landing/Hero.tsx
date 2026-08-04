"use client";

import { motion } from "motion/react";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  fadeInUp,
  staggerContainer,
  scaleIn,
} from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[120px] animate-pulse-glow" />
        <div className="absolute -top-20 right-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/15 blur-[120px] animate-pulse-glow [animation-delay:1.5s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-indigo-600/10 blur-[150px]" />

        {/* Grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-40" />

        {/* Top fade */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#09090b] to-transparent" />
        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[#09090b] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:py-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-300 backdrop-blur-sm">
              <Sparkles className="size-3.5 text-violet-400" />
              <span>Open Source & Free to Start</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Transform Long Videos into{" "}
            <span className="gradient-text">Viral Shorts</span>{" "}
            with AI
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-2xl text-lg text-zinc-400 leading-relaxed md:text-xl"
          >
            Upload your long-form content and let AI automatically cut, caption,
            and optimize clips for YouTube Shorts, Instagram Reels, and TikTok —
            in minutes, not hours.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Button
              className="h-12 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-8 text-base font-medium text-white border-0 hover:opacity-90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]"
            >
              Start Free
              <ArrowRight className="size-4 ml-1" />
            </Button>
            <Button
              variant="outline"
              className="h-12 rounded-2xl border-white/10 bg-white/5 px-8 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-all duration-300"
            >
              <Play className="size-4 mr-1" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Dashboard Mockup */}
          <motion.div
            variants={scaleIn}
            className="mt-20 w-full max-w-5xl"
          >
            <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-1 shadow-2xl shadow-violet-500/5 backdrop-blur-sm">
              {/* Window chrome */}
              <div className="flex items-center gap-2 rounded-t-xl bg-white/[0.04] px-4 py-3 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="size-3 rounded-full bg-white/10" />
                  <div className="size-3 rounded-full bg-white/10" />
                  <div className="size-3 rounded-full bg-white/10" />
                </div>
                <div className="mx-auto flex h-6 w-64 items-center justify-center rounded-md bg-white/5 text-xs text-zinc-500">
                  app.veodit.com/editor
                </div>
              </div>

              {/* Editor content */}
              <div className="rounded-b-xl bg-zinc-950/50 p-4 md:p-6">
                <div className="grid gap-4 md:grid-cols-[1fr_280px]">
                  {/* Video preview area */}
                  <div className="space-y-4">
                    {/* Preview */}
                    <div className="aspect-video rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-800 border border-white/5 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-cyan-500/10" />
                      <div className="relative flex flex-col items-center gap-3">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                          <Play className="size-6 text-white ml-0.5" />
                        </div>
                        <span className="text-sm text-zinc-400">Preview</span>
                      </div>
                      {/* Caption overlay */}
                      <div className="absolute bottom-4 inset-x-4 flex justify-center">
                        <div className="rounded-lg bg-black/70 px-4 py-2 backdrop-blur-sm">
                          <span className="text-sm text-white font-medium">
                            &quot;This is how we{" "}
                            <span className="text-violet-400">transform content</span>
                            ...&quot;
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs text-zinc-500 font-medium">Timeline</span>
                        <span className="text-xs text-zinc-600">00:00</span>
                        <div className="flex-1" />
                        <span className="text-xs text-zinc-600">12:34</span>
                      </div>
                      <div className="flex gap-1 h-10">
                        {Array.from({ length: 24 }).map((_, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-sm transition-colors"
                            style={{
                              backgroundColor:
                                i >= 3 && i <= 6
                                  ? "oklch(0.6 0.15 280 / 50%)"
                                  : i >= 10 && i <= 14
                                  ? "oklch(0.6 0.15 200 / 50%)"
                                  : i >= 18 && i <= 20
                                  ? "oklch(0.6 0.15 280 / 50%)"
                                  : "oklch(1 0 0 / 5%)",
                            }}
                          />
                        ))}
                      </div>
                      <div className="flex gap-1 h-3 mt-1">
                        {Array.from({ length: 24 }).map((_, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-sm"
                            style={{
                              backgroundColor:
                                i >= 3 && i <= 6
                                  ? "oklch(0.65 0.12 140 / 40%)"
                                  : i >= 10 && i <= 14
                                  ? "oklch(0.65 0.12 140 / 40%)"
                                  : "oklch(1 0 0 / 3%)",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right panel */}
                  <div className="space-y-3 hidden md:block">
                    <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="size-3.5 text-violet-400" />
                        <span className="text-xs font-medium text-zinc-300">AI Suggestions</span>
                      </div>
                      <div className="space-y-2">
                        {["High energy intro", "Key insight moment", "Viral hook detected"].map(
                          (suggestion, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2 text-xs text-zinc-400"
                            >
                              <div className="size-1.5 rounded-full bg-violet-400" />
                              {suggestion}
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4">
                      <span className="text-xs font-medium text-zinc-300">Export Queue</span>
                      <div className="mt-3 space-y-2">
                        {[
                          { label: "YouTube Short", progress: 100 },
                          { label: "Instagram Reel", progress: 72 },
                          { label: "TikTok", progress: 0 },
                        ].map((item) => (
                          <div key={item.label} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-zinc-500">{item.label}</span>
                              <span className="text-zinc-600">
                                {item.progress === 100
                                  ? "Done"
                                  : item.progress === 0
                                  ? "Queued"
                                  : `${item.progress}%`}
                              </span>
                            </div>
                            <div className="h-1 rounded-full bg-white/5">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all"
                                style={{ width: `${item.progress}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating accent cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-1/3 hidden lg:block"
            >
              <div className="rounded-2xl glass p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-violet-500/5">
                    <Sparkles className="size-5 text-violet-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">3 clips found</p>
                    <p className="text-xs text-zinc-500">AI analysis complete</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-4 top-1/2 hidden lg:block"
            >
              <div className="rounded-2xl glass p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-500/5">
                    <Play className="size-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">4K Export</p>
                    <p className="text-xs text-zinc-500">Ready to download</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
