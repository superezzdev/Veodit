"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRICING_TIERS } from "@/constants";
import {
  fadeInUp,
  staggerContainer,
  hoverLift,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-1/3 h-[400px] w-[600px] rounded-full bg-violet-600/5 blur-[150px]" />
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
            Pricing
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold text-white sm:text-4xl md:text-5xl tracking-tight"
          >
            Start Free.{" "}
            <span className="gradient-text">Scale When Ready.</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto"
          >
            Open source at its core. Upgrade for more power, or self-host for
            complete control.
          </motion.p>

          {/* Toggle */}
          <motion.div
            variants={fadeInUp}
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] p-1"
          >
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all",
                !yearly
                  ? "bg-white text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all flex items-center gap-2",
                yearly
                  ? "bg-white text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              )}
            >
              Yearly
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                Save 20%
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto"
        >
          {PRICING_TIERS.map((tier) => (
            <motion.div
              key={tier.name}
              variants={fadeInUp}
              whileHover={hoverLift}
              className={cn(
                "relative rounded-2xl p-8 flex flex-col",
                tier.highlighted
                  ? "border border-violet-500/30 bg-gradient-to-b from-violet-500/[0.08] to-transparent"
                  : "border border-white/[0.06] bg-white/[0.02]"
              )}
            >
              {/* Highlight glow */}
              {tier.highlighted && (
                <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-violet-500/20 via-transparent to-cyan-500/10 opacity-50" />
              )}

              <div className="relative">
                {/* Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-semibold text-white">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <Badge className="bg-violet-500/10 text-violet-300 border-violet-500/20 text-[10px] px-2">
                        {tier.badge}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-zinc-500">{tier.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">
                      ${yearly ? tier.yearlyPrice : tier.monthlyPrice}
                    </span>
                    {tier.monthlyPrice > 0 && (
                      <span className="text-sm text-zinc-500">/month</span>
                    )}
                  </div>
                  {tier.monthlyPrice === 0 && (
                    <p className="text-sm text-zinc-500 mt-1">Free forever</p>
                  )}
                  {yearly && tier.monthlyPrice > 0 && (
                    <p className="text-xs text-zinc-600 mt-1">
                      Billed ${tier.yearlyPrice * 12}/year
                    </p>
                  )}
                </div>

                {/* CTA */}
                <Button
                  className={cn(
                    "w-full h-11 rounded-xl text-sm font-medium transition-all duration-300 mb-8",
                    tier.highlighted
                      ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white border-0 hover:opacity-90 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]"
                      : "bg-white/5 text-zinc-300 border border-white/10 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {tier.cta}
                </Button>

                {/* Features */}
                <div className="space-y-3">
                  {tier.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm"
                    >
                      <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/5">
                        <Check className="size-2.5 text-zinc-400" />
                      </div>
                      <span className="text-zinc-400">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Self-host note */}
                {tier.name === "Team" && (
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <p className="text-xs text-zinc-600 text-center">
                      Self-hosting available with Docker & Kubernetes support
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
