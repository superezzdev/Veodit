"use client";

import { motion } from "motion/react";
import { WORKFLOW_STEPS } from "@/constants";
import {
  fadeInUp,
  staggerContainerSlow,
} from "@/lib/animations";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 right-1/4 h-[300px] w-[600px] rounded-full bg-cyan-600/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <motion.div
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p
            variants={fadeInUp}
            className="text-sm font-medium uppercase tracking-widest text-cyan-400 mb-4"
          >
            How It Works
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold text-white sm:text-4xl md:text-5xl tracking-tight"
          >
            Three Steps to{" "}
            <span className="gradient-text">Viral Content</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto"
          >
            From raw footage to platform-ready clips in minutes. No editing
            experience required.
          </motion.p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-8 md:grid-cols-3 md:gap-6"
        >
          {WORKFLOW_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                variants={fadeInUp}
                className="relative group"
              >
                {/* Connector line (desktop) */}
                {index < WORKFLOW_STEPS.length - 1 && (
                  <div className="pointer-events-none absolute top-12 left-[calc(50%+40px)] right-0 hidden md:block translate-x-4">
                    <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent" />
                  </div>
                )}

                <div className="flex flex-col items-center text-center">
                  {/* Step number + icon */}
                  <div className="relative mb-6">
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/[0.08] bg-white/[0.03] transition-all duration-500 group-hover:border-white/[0.15] group-hover:bg-white/[0.05]">
                      <Icon className="size-10 text-zinc-400 transition-colors group-hover:text-white" />
                    </div>
                    {/* Step badge */}
                    <div className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 text-xs font-bold text-white shadow-lg shadow-violet-500/20">
                      {step.step}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
                    {step.description}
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
