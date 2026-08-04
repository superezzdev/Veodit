"use client";

import { motion } from "motion/react";
import {
  Subtitles,
  VolumeX,
  Sparkles,
  Maximize2,
  Wand2,
  Share2,
} from "lucide-react";
import { fadeInUp, hoverLift, staggerContainer } from "@/lib/animations";

export interface FeatureItem {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  badge?: string;
  color: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: "captions",
    icon: Subtitles,
    title: "AI Captions",
    description: "Automatically generate viral animated subtitles with word-by-word highlighting and customizable presets.",
    badge: "99.4% Accuracy",
    color: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  },
  {
    id: "silence",
    icon: VolumeX,
    title: "Remove Silence",
    description: "Instantly trim awkward pauses, dead air, and filler words to keep your audience engaged every second.",
    badge: "Auto-Cut",
    color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
  {
    id: "highlights",
    icon: Sparkles,
    title: "AI Highlight Detection",
    description: "Intelligent content analysis identifies high-emotion moments, jokes, and key takeaways automatically.",
    badge: "Multi-Clip",
    color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  {
    id: "auto-zoom",
    icon: Maximize2,
    title: "Auto Zoom & Reframe",
    description: "Dynamic camera movement and speaker tracking convert 16:9 landscape videos into perfectly focused 9:16 vertical shorts.",
    badge: "Smart Tracking",
    color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    id: "graphics",
    icon: Wand2,
    title: "Motion Graphics",
    description: "Add professional sound effects, progress bars, lower thirds, and animated overlays with one click.",
    badge: "Pro Style",
    color: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  },
  {
    id: "export",
    icon: Share2,
    title: "Export Anywhere",
    description: "One-click export directly formatted for YouTube Shorts, Instagram Reels, TikTok, and LinkedIn Video.",
    badge: "4K 60FPS",
    color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  },
];

export function FeatureGrid() {
  return (
    <section className="space-y-8 pt-6">
      {/* Section Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
          Everything you need for <span className="gradient-text">Viral Video Creation</span>
        </h2>
        <p className="text-sm text-zinc-400">
          Powered by cutting-edge AI models designed to turn raw video into high-converting vertical content.
        </p>
      </div>

      {/* Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.id}
              variants={fadeInUp}
              whileHover={hoverLift}
              className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all hover:bg-white/[0.04] hover:border-white/[0.12] hover:shadow-xl hover:shadow-violet-500/5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div
                    className={`flex size-12 items-center justify-center rounded-xl border ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="size-6" />
                  </div>

                  {feature.badge && (
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-400">
                      {feature.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white group-hover:text-violet-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
