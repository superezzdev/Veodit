"use client";

import { motion } from "motion/react";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/github";
import { GITHUB_REPO } from "@/constants";
import type { GitHubRepoData } from "@/types";
import {
  fadeInUp,
  staggerContainer,
} from "@/lib/animations";

interface GitHubRepoProps {
  /** Override with dynamic data from GitHub API */
  data?: Partial<GitHubRepoData>;
}

export function GitHubRepo({ data }: GitHubRepoProps) {
  const repo = { ...GITHUB_REPO, ...data };

  return (
    <section className="relative py-24 md:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-12"
        >
          <motion.p
            variants={fadeInUp}
            className="text-sm font-medium uppercase tracking-widest text-zinc-500 mb-4"
          >
            Open Source
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold text-white sm:text-4xl md:text-5xl tracking-tight"
          >
            Built in the Open
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto"
          >
            Veodit is fully open source. Inspect the code, contribute features,
            or self-host on your own infrastructure.
          </motion.p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="max-w-xl mx-auto"
        >
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.05]">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/5">
                    <GitHubIcon className="size-5 text-zinc-300" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm text-zinc-500">
                        {repo.owner}
                      </span>
                      <span className="text-sm text-zinc-600">/</span>
                      <span className="text-sm font-semibold text-white">
                        {repo.repo}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-600">Public repository</span>
                  </div>
                </div>
                <ExternalLink className="size-4 text-zinc-600 transition-colors group-hover:text-zinc-400" />
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-400 mb-5 leading-relaxed">
                {repo.description}
              </p>

              {/* Stats */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-sm text-zinc-500">
                  <Star className="size-4 text-amber-400" />
                  <span className="font-medium text-zinc-300">
                    {repo.stars.toLocaleString()}
                  </span>
                  <span>stars</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-zinc-500">
                  <GitFork className="size-3.5" />
                  <span className="font-medium text-zinc-300">
                    {repo.forks.toLocaleString()}
                  </span>
                  <span>forks</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-zinc-500">
                  <div className="size-3 rounded-full bg-blue-500" />
                  <span>{repo.language}</span>
                </div>
              </div>
            </div>
          </a>

          {/* Star CTA */}
          <div className="mt-6 flex justify-center">
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 rounded-xl bg-white/5 border border-white/10 px-6 text-sm font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-all duration-300"
            >
              <Star className="size-4" />
              Star on GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
