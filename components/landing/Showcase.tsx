"use client";

import { motion } from "motion/react";
import {
  Play,
  Sparkles,
  Captions,
  Layers,
  Timer,
  Gauge,
} from "lucide-react";
import {
  fadeInUp,
  staggerContainer,
  scaleIn,
} from "@/lib/animations";

export function Showcase() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/3 h-[400px] w-[400px] rounded-full bg-violet-600/8 blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/3 h-[300px] w-[300px] rounded-full bg-cyan-500/8 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p
            variants={fadeInUp}
            className="text-sm font-medium uppercase tracking-widest text-violet-400 mb-4"
          >
            Editor Preview
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold text-white sm:text-4xl md:text-5xl tracking-tight"
          >
            A Professional Editor,{" "}
            <span className="gradient-text">Powered by AI</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto"
          >
            Every tool you need, enhanced with artificial intelligence. Review,
            refine, and export — all in one place.
          </motion.p>
        </motion.div>

        {/* Editor mockup */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="relative"
        >
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-1 shadow-2xl shadow-violet-500/5">
            {/* Window bar */}
            <div className="flex items-center justify-between rounded-t-[20px] bg-white/[0.03] px-5 py-3 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="size-3 rounded-full bg-red-500/60" />
                <div className="size-3 rounded-full bg-yellow-500/60" />
                <div className="size-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-zinc-500">Veodit Editor</span>
                <div className="h-4 w-px bg-white/5" />
                <span className="text-xs text-zinc-600">project_01.veodit</span>
              </div>
              <div className="w-[52px]" />
            </div>

            {/* Editor body */}
            <div className="grid gap-px bg-white/[0.02] md:grid-cols-[200px_1fr_240px] rounded-b-[20px] overflow-hidden">
              {/* Left sidebar — Asset panel */}
              <div className="hidden md:flex flex-col bg-zinc-950/80 p-4 border-r border-white/5 gap-4">
                <div>
                  <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Clips</span>
                  <div className="mt-3 space-y-2">
                    {["Intro Hook", "Main Point", "Call to Action"].map((clip, i) => (
                      <div
                        key={clip}
                        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs transition-colors cursor-pointer ${
                          i === 0
                            ? "bg-violet-500/10 text-violet-300 border border-violet-500/20"
                            : "text-zinc-500 hover:bg-white/5 hover:text-zinc-300"
                        }`}
                      >
                        <Play className="size-3" />
                        {clip}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">AI Detected</span>
                  <div className="mt-3 space-y-2">
                    {[
                      { label: "Silence", count: 12 },
                      { label: "Filler words", count: 8 },
                      { label: "Dead frames", count: 3 },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-zinc-500 hover:bg-white/5 cursor-pointer transition-colors"
                      >
                        <span>{item.label}</span>
                        <span className="rounded-full bg-white/5 px-1.5 py-0.5 text-[10px] text-zinc-600">
                          {item.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Center — Preview + Timeline */}
              <div className="flex flex-col bg-zinc-950/60 min-h-[400px] md:min-h-[500px]">
                {/* Preview */}
                <div className="flex-1 flex items-center justify-center p-4 md:p-6 relative">
                  <div className="w-full max-w-md aspect-[9/16] rounded-2xl bg-gradient-to-b from-zinc-800 to-zinc-900 border border-white/5 relative overflow-hidden">
                    {/* Video content simulation */}
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-cyan-500/10" />

                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-transform hover:scale-110 cursor-pointer">
                        <Play className="size-7 text-white ml-1" />
                      </div>
                    </div>

                    {/* Top bar */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                      <div className="rounded-md bg-black/50 px-2 py-1 text-[10px] text-white backdrop-blur-sm">
                        9:16
                      </div>
                      <div className="rounded-md bg-black/50 px-2 py-1 text-[10px] text-white backdrop-blur-sm">
                        0:42 / 0:58
                      </div>
                    </div>

                    {/* Caption overlay */}
                    <div className="absolute bottom-12 inset-x-3 flex justify-center">
                      <div className="rounded-xl bg-black/60 px-4 py-2.5 backdrop-blur-sm">
                        <span className="text-sm text-white font-medium">
                          This is the <span className="text-violet-400 font-bold">key moment</span> that
                        </span>
                      </div>
                    </div>

                    {/* Motion graphic indicator */}
                    <div className="absolute bottom-3 right-3">
                      <div className="flex items-center gap-1 rounded-md bg-violet-500/20 px-2 py-1 text-[10px] text-violet-300 backdrop-blur-sm">
                        <Sparkles className="size-2.5" />
                        Motion FX
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="border-t border-white/5 p-4">
                  {/* Controls */}
                  <div className="flex items-center gap-3 mb-3">
                    <button className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                      <Play className="size-3 text-white" />
                    </button>
                    <span className="text-xs text-zinc-500 font-mono">00:42.16</span>
                    <div className="flex-1" />
                    <div className="flex items-center gap-1 text-xs text-zinc-600">
                      <Gauge className="size-3" />
                      <span>1x</span>
                    </div>
                  </div>

                  {/* Tracks */}
                  <div className="space-y-1.5">
                    {/* Video track */}
                    <div className="flex items-center gap-2">
                      <span className="w-16 text-[10px] text-zinc-600 truncate">Video</span>
                      <div className="flex-1 flex gap-0.5 h-8">
                        <div className="w-[15%] rounded-md bg-violet-500/30 border border-violet-500/20" />
                        <div className="w-[3%]" />
                        <div className="w-[25%] rounded-md bg-violet-500/40 border border-violet-500/20" />
                        <div className="w-[2%]" />
                        <div className="w-[20%] rounded-md bg-cyan-500/30 border border-cyan-500/20" />
                        <div className="w-[3%]" />
                        <div className="w-[18%] rounded-md bg-violet-500/25 border border-violet-500/15" />
                      </div>
                    </div>

                    {/* Audio track */}
                    <div className="flex items-center gap-2">
                      <span className="w-16 text-[10px] text-zinc-600 truncate">Audio</span>
                      <div className="flex-1 h-5 rounded-md bg-white/[0.04] relative overflow-hidden">
                        {/* Waveform simulation */}
                        <div className="absolute inset-0 flex items-center gap-px px-1">
                          {Array.from({ length: 60 }).map((_, i) => (
                            <div
                              key={i}
                              className="flex-1 bg-emerald-500/30 rounded-full"
                              style={{
                                height: `${25 + Math.abs(Math.sin(i * 0.4) * 45 + Math.cos(i * 0.75) * 25)}%`,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Captions track */}
                    <div className="flex items-center gap-2">
                      <span className="w-16 text-[10px] text-zinc-600 truncate">Captions</span>
                      <div className="flex-1 flex gap-1 h-5">
                        <div className="w-[12%] rounded-sm bg-amber-500/20 border border-amber-500/10" />
                        <div className="w-[8%]" />
                        <div className="w-[18%] rounded-sm bg-amber-500/25 border border-amber-500/10" />
                        <div className="w-[5%]" />
                        <div className="w-[15%] rounded-sm bg-amber-500/20 border border-amber-500/10" />
                        <div className="w-[6%]" />
                        <div className="w-[20%] rounded-sm bg-amber-500/25 border border-amber-500/10" />
                      </div>
                    </div>
                  </div>

                  {/* Playhead */}
                  <div className="relative mt-2 h-2">
                    <div className="absolute left-[42%] top-0 w-px h-full bg-violet-400" />
                    <div className="absolute left-[42%] -top-0.5 -translate-x-1/2 size-2 rounded-full bg-violet-400" />
                  </div>
                </div>
              </div>

              {/* Right sidebar — Properties */}
              <div className="hidden md:flex flex-col bg-zinc-950/80 p-4 border-l border-white/5 gap-4">
                <div>
                  <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Properties</span>
                  <div className="mt-3 space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-500">Aspect Ratio</span>
                        <span className="text-zinc-300">9:16</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-500">Resolution</span>
                        <span className="text-zinc-300">1080×1920</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-500">Duration</span>
                        <span className="text-zinc-300">00:58</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-500">FPS</span>
                        <span className="text-zinc-300">60</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-white/5" />

                <div>
                  <div className="flex items-center gap-1.5 mb-3">
                    <Captions className="size-3 text-amber-400" />
                    <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Captions</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="rounded-lg bg-white/[0.04] p-2.5 text-xs text-zinc-400 border border-white/5">
                      <span className="text-zinc-600 mr-1">0:42</span> This is the key moment that...
                    </div>
                    <div className="rounded-lg bg-white/[0.04] p-2.5 text-xs text-zinc-500 border border-transparent">
                      <span className="text-zinc-600 mr-1">0:45</span> ...everyone needs to understand
                    </div>
                  </div>
                </div>

                <div className="h-px bg-white/5" />

                <div>
                  <div className="flex items-center gap-1.5 mb-3">
                    <Layers className="size-3 text-violet-400" />
                    <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Effects</span>
                  </div>
                  <div className="space-y-1.5">
                    {["Auto Zoom", "Caption Style A", "Fade Transition"].map((effect) => (
                      <div
                        key={effect}
                        className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 text-xs text-zinc-400 border border-white/5"
                      >
                        <span>{effect}</span>
                        <div className="size-3 rounded bg-violet-500/30" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Timer className="size-3 text-cyan-400" />
                    <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Render</span>
                  </div>
                  <div className="rounded-xl bg-gradient-to-r from-violet-500/10 to-cyan-500/10 border border-white/5 p-3 text-center">
                    <span className="text-xs font-medium text-white">Export Ready</span>
                    <div className="mt-2 h-1.5 rounded-full bg-white/5">
                      <div className="h-full w-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
