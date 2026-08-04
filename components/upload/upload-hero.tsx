"use client";

import { motion } from "motion/react";
import { Sparkles, Video, Wand2 } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export interface UploadHeroProps {
  userName?: string | null;
}

export function UploadHero({ userName }: UploadHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-violet-950/20 via-zinc-950/80 to-zinc-950 p-8 md:p-12 text-center backdrop-blur-2xl shadow-2xl shadow-violet-500/5">
      {/* Background Decorative Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 size-96 rounded-full bg-violet-600/15 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-0 right-1/4 size-64 rounded-full bg-cyan-500/10 blur-[100px]" />
        <div className="absolute inset-0 grid-pattern opacity-15" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-4xl space-y-6"
      >
        {/* Badge */}
        <motion.div variants={fadeInUp} className="flex items-center justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold text-violet-300 backdrop-blur-md shadow-lg shadow-violet-500/10">
            <Sparkles className="size-3.5 text-violet-400 animate-pulse" />
            <span>🚀 Open Source AI Video Editing Platform</span>
          </div>
        </motion.div>

        {/* Personalized Welcome (if available) */}
        {userName && (
          <motion.p variants={fadeInUp} className="text-xs uppercase tracking-widest text-zinc-400 font-mono">
            Welcome back, <span className="text-violet-300 font-semibold">{userName}</span>
          </motion.p>
        )}

        {/* Main Headline */}
        <motion.h1
          variants={fadeInUp}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]"
        >
          Transform Long Videos into{" "}
          <span className="gradient-text">Viral Shorts with AI</span>
        </motion.h1>

        {/* Supporting Copy */}
        <motion.p
          variants={fadeInUp}
          className="mx-auto max-w-2xl text-base sm:text-lg text-zinc-300 leading-relaxed font-normal"
        >
          Upload a long-form video and let AI automatically remove silence, generate captions, detect highlights, create engaging short clips, and prepare your content for YouTube Shorts, Instagram Reels, and TikTok.
        </motion.p>

        {/* Key Pills / Feature Chips */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs text-zinc-400"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-zinc-300">
            <Wand2 className="size-3.5 text-violet-400" />
            Auto Silence Removal
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-zinc-300">
            <Sparkles className="size-3.5 text-cyan-400" />
            AI Dynamic Captions
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-zinc-300">
            <Video className="size-3.5 text-emerald-400" />
            Auto 9:16 Reframe
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
