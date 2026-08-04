"use client";

import { motion } from "motion/react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/constants";
import {
  fadeInUp,
  staggerContainer,
} from "@/lib/animations";

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 md:py-32">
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
            FAQ
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold text-white sm:text-4xl md:text-5xl tracking-tight"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto"
          >
            Everything you need to know about Veodit and AI-powered video
            editing.
          </motion.p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="max-w-2xl mx-auto"
        >
          <Accordion>
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={index}
                value={index}
                className="border-b border-white/5"
              >
                <AccordionTrigger className="py-5 text-left text-base font-medium text-zinc-200 hover:text-white hover:no-underline [&>svg]:text-zinc-600">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-zinc-400 leading-relaxed">
                  <p>{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
