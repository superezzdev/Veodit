"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  fadeInUp,
  staggerContainer,
} from "@/lib/animations";

export function CTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-600/[0.06] to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-violet-600/10 blur-[150px]" />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-cyan-500/8 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center"
        >
          <motion.div
            variants={fadeInUp}
            className="mx-auto max-w-3xl"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl tracking-tight">
              Ready to Transform{" "}
              <span className="gradient-text">Your Content?</span>
            </h2>
            <p className="mt-6 text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Join thousands of creators who save hours every week with
              AI-powered video editing. Start for free — no credit card required.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Button
              className="h-13 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-10 text-base font-medium text-white border-0 hover:opacity-90 transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]"
            >
              Start Editing for Free
              <ArrowRight className="size-4 ml-1.5" />
            </Button>
            <Button
              variant="outline"
              className="h-13 rounded-2xl border-white/10 bg-white/5 px-8 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-all duration-300"
            >
              View Documentation
            </Button>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="mt-6 text-sm text-zinc-600"
          >
            Free tier includes 5 videos/month • No credit card required •
            Open source
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
