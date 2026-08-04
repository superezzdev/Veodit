"use client";

import { motion } from "motion/react";
import {
  CheckCircle2,
  Sparkles,
  RefreshCw,
  ArrowRight,
  Video,
  FileCheck,
  Play,
  Copy,
} from "lucide-react";
import { useState } from "react";
import { formatBytes } from "./file-metadata";
import { scaleIn } from "@/lib/animations";

export interface UploadSuccessProps {
  file: File;
  projectId?: string;
  signedUrl?: string;
  onUploadAnother: () => void;
}

export function UploadSuccess({
  file,
  projectId,
  signedUrl,
  onUploadAnother,
}: UploadSuccessProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyProjectId = () => {
    if (!projectId) return;
    navigator.clipboard.writeText(projectId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      className="w-full rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-emerald-950/20 via-zinc-950 to-zinc-950 p-6 md:p-10 text-center backdrop-blur-2xl shadow-2xl shadow-emerald-500/5 space-y-6"
    >
      {/* Animated Success Icon */}
      <div className="relative mx-auto flex size-20 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl animate-pulse" />
        <div className="relative flex size-20 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 shadow-xl shadow-emerald-500/20">
          <CheckCircle2 className="size-10 animate-in zoom-in-50 duration-300" />
        </div>
      </div>

      {/* Heading & Subtitle */}
      <div className="space-y-2 max-w-md mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Video uploaded successfully!
        </h2>
        <p className="text-sm text-zinc-400">
          Your video has been processed by the Inngest pipeline and safely saved in AWS S3.
        </p>
      </div>

      {/* Embedded Video Preview Player if signedUrl available */}
      {signedUrl && (
        <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-black/60 shadow-2xl">
          <video
            src={signedUrl}
            controls
            playsInline
            className="w-full max-h-[320px] object-contain rounded-2xl bg-black"
          />
        </div>
      )}

      {/* Uploaded File Summary Card */}
      <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white/[0.02] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex size-10 items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 shrink-0">
            <Video className="size-5" />
          </div>
          <div className="truncate">
            <h4 className="text-sm font-semibold text-white truncate">{file.name}</h4>
            <p className="text-xs text-zinc-400 font-mono">
              {formatBytes(file.size)} &bull; S3 Verified
            </p>
          </div>
        </div>

        {/* Project ID Tag */}
        {projectId && (
          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-mono text-violet-300">
              {projectId}
              <button
                onClick={handleCopyProjectId}
                type="button"
                className="hover:text-white transition-colors cursor-pointer"
                title="Copy Project ID"
              >
                <Copy className="size-3" />
              </button>
            </span>
            {copied && <span className="text-[10px] text-emerald-400 font-mono">Copied!</span>}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
        {/* Upload Another Button */}
        <button
          onClick={onUploadAnother}
          type="button"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-zinc-100 hover:bg-white/15 hover:text-white transition-all cursor-pointer backdrop-blur-md"
        >
          <RefreshCw className="size-4" />
          <span>Upload Another Video</span>
        </button>

        {/* Continue to AI Processing */}
        <div className="w-full sm:w-auto relative group">
          <button
            type="button"
            disabled
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white opacity-50 cursor-not-allowed border border-white/10"
          >
            <Sparkles className="size-4" />
            <span>Continue to AI Processing</span>
            <ArrowRight className="size-4" />
          </button>

          <div className="absolute -top-3 -right-2 rounded-full bg-violet-500 text-white font-semibold text-[10px] uppercase tracking-wider px-2 py-0.5 shadow-md border border-white/20">
            Coming Soon
          </div>
        </div>
      </div>
    </motion.div>
  );
}
