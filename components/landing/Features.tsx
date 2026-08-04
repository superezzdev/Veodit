"use client";

import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { FEATURES } from "@/constants";
import {
  fadeInUp,
  staggerContainer,
  hoverLift,
} from "@/lib/animations";

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      {/* Subtle background gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] rounded-full bg-violet-600/5 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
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
            Features
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold text-white sm:text-4xl md:text-5xl tracking-tight"
          >
            Everything You Need to Create{" "}
            <span className="gradient-text">Viral Content</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto"
          >
            Powerful AI tools that handle every aspect of short-form content
            creation, from cutting to captioning to publishing.
          </motion.p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                whileHover={hoverLift}
                className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-colors duration-300 hover:bg-white/[0.04] hover:border-white/[0.1]"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-violet-600/5 to-cyan-500/5" />

                <div className="relative">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-500/10 border border-white/5">
                    <Icon className="size-5 text-violet-400" />
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-base font-semibold text-white">
                      {feature.title}
                    </h3>
                    {feature.comingSoon && (
                      <Badge
                        variant="secondary"
                        className="text-[10px] px-1.5 py-0 h-5 bg-white/5 text-zinc-500 border border-white/5"
                      >
                        Soon
                      </Badge>
                    )}
                  </div>

                  <p className="text-sm text-zinc-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
