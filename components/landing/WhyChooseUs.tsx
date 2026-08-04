"use client";

import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { COMPARISON_ITEMS } from "@/constants";
import {
  fadeInUp,
  staggerContainer,
  slideInLeft,
  slideInRight,
} from "@/lib/animations";

export function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-violet-600/5 blur-[150px]" />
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
            Why Veodit
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold text-white sm:text-4xl md:text-5xl tracking-tight"
          >
            Stop Editing Manually.{" "}
            <span className="gradient-text">Let AI Do It.</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto"
          >
            See how AI editing transforms your workflow compared to traditional
            tools.
          </motion.p>
        </motion.div>

        {/* Comparison cards */}
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {/* Traditional */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8"
          >
            <div className="mb-6">
              <div className="inline-flex items-center rounded-full border border-red-500/20 bg-red-500/5 px-3 py-1 text-xs font-medium text-red-400">
                Traditional Editing
              </div>
            </div>
            <div className="space-y-4">
              {COMPARISON_ITEMS.map((item) => (
                <div
                  key={`traditional-${item.label}`}
                  className="flex items-center gap-3"
                >
                  {item.traditional ? (
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/10">
                      <X className="size-3 text-red-400" />
                    </div>
                  ) : (
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-800">
                      <X className="size-3 text-zinc-600" />
                    </div>
                  )}
                  <span
                    className={`text-sm ${
                      item.traditional ? "text-zinc-400" : "text-zinc-600"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-xl bg-red-500/5 border border-red-500/10 px-4 py-3 text-center">
              <span className="text-2xl font-bold text-red-400">4-8 hrs</span>
              <p className="text-xs text-zinc-500 mt-1">Average time per video</p>
            </div>
          </motion.div>

          {/* AI Editing */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="rounded-2xl border border-violet-500/20 bg-gradient-to-b from-violet-500/[0.06] to-transparent p-8 relative overflow-hidden"
          >
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-cyan-500/5" />

            <div className="relative">
              <div className="mb-6">
                <div className="inline-flex items-center rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
                  ✨ AI Editing with Veodit
                </div>
              </div>
              <div className="space-y-4">
                {COMPARISON_ITEMS.map((item) => (
                  <div
                    key={`ai-${item.label}`}
                    className="flex items-center gap-3"
                  >
                    {item.ai ? (
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-500/30">
                        <Check className="size-3 text-white" />
                      </div>
                    ) : (
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-800">
                        <Check className="size-3 text-zinc-600" />
                      </div>
                    )}
                    <span
                      className={`text-sm ${
                        item.ai ? "text-zinc-200" : "text-zinc-600"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-xl bg-gradient-to-r from-violet-500/10 to-cyan-500/10 border border-violet-500/15 px-4 py-3 text-center">
                <span className="text-2xl font-bold gradient-text">5 min</span>
                <p className="text-xs text-zinc-500 mt-1">Average time per video</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
