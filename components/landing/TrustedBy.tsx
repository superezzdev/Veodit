"use client";

import { motion } from "motion/react";
import { fadeIn } from "@/lib/animations";
import { TRUSTED_BY_LOGOS } from "@/constants";

export function TrustedBy() {
  // Duplicate for seamless marquee
  const logos = [...TRUSTED_BY_LOGOS, ...TRUSTED_BY_LOGOS];

  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="mx-auto max-w-7xl px-6"
      >
        <p className="text-center text-sm font-medium uppercase tracking-widest text-zinc-600 mb-10">
          Trusted by creators & teams worldwide
        </p>
      </motion.div>

      {/* Marquee */}
      <div className="relative">
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#09090b] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#09090b] to-transparent" />

        <div className="flex animate-marquee whitespace-nowrap">
          {logos.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="mx-8 flex-shrink-0 flex items-center"
            >
              <span className="text-xl font-semibold text-zinc-700 tracking-tight select-none">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
