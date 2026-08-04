"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { Play, RefreshCw, Upload, CheckCircle2, Film, Video } from "lucide-react";
import { FileMetadata } from "./file-metadata";
import { scaleIn } from "@/lib/animations";

export interface SelectedVideoCardProps {
  file: File;
  onPreview: () => void;
  onChangeFile: () => void;
  onStartUpload: () => void;
  duration?: number | null;
  resolution?: string | null;
  onMetadataExtracted?: (duration: number, resolution: string) => void;
}

export function SelectedVideoCard({
  file,
  onPreview,
  onChangeFile,
  onStartUpload,
  duration: propDuration,
  resolution: propResolution,
  onMetadataExtracted,
}: SelectedVideoCardProps) {
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [extractedDuration, setExtractedDuration] = useState<number | null>(propDuration || null);
  const [extractedResolution, setExtractedResolution] = useState<string | null>(propResolution || null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  // Extract thumbnail, duration & resolution from browser object URL
  useEffect(() => {
    if (!file) return;

    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;

    const video = document.createElement("video");
    video.src = url;
    video.preload = "metadata";
    video.currentTime = 1; // Seek 1s in to get a nice frame
    videoRef.current = video;

    const handleLoadedMetadata = () => {
      const dur = video.duration || 0;
      const res = video.videoWidth && video.videoHeight ? `${video.videoWidth}x${video.videoHeight}` : null;
      setExtractedDuration(dur);
      if (res) setExtractedResolution(res);

      if (onMetadataExtracted && dur) {
        onMetadataExtracted(dur, res || "");
      }
    };

    const handleSeeked = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth || 320;
        canvas.height = video.videoHeight || 180;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
          setThumbnailUrl(dataUrl);
        }
      } catch (err) {
        console.warn("Could not extract canvas frame for thumbnail:", err);
      }
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("seeked", handleSeeked);

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("seeked", handleSeeked);
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, [file, onMetadataExtracted]);

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      className="w-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-zinc-950/80 p-6 md:p-8 backdrop-blur-2xl shadow-2xl shadow-violet-500/5 space-y-6"
    >
      {/* Header Status Badge */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          <CheckCircle2 className="size-3.5 text-emerald-400" />
          <span>Video Selected & Ready</span>
        </div>

        <button
          onClick={onChangeFile}
          type="button"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          <RefreshCw className="size-3.5" />
          <span>Change file</span>
        </button>
      </div>

      {/* Main Content Info Grid */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Video Thumbnail Preview */}
        <div
          onClick={onPreview}
          className="group relative h-44 w-full md:w-72 shrink-0 rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 shadow-xl cursor-pointer"
        >
          {thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={thumbnailUrl}
              alt={file.name}
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-950/40 to-zinc-900 text-zinc-500">
              <Film className="size-12 mb-2 text-violet-400/60 animate-pulse" />
              <span className="text-xs font-mono">Generating preview...</span>
            </div>
          )}

          {/* Hover Play Overlay */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="flex size-14 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/50 group-hover:scale-110 transition-transform">
              <Play className="size-6 fill-current translate-x-0.5" />
            </div>
          </div>

          {/* Quick Duration Tag on Thumbnail */}
          {extractedDuration && (
            <div className="absolute bottom-2 right-2 rounded-md bg-black/70 px-2 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-md">
              {Math.floor(extractedDuration / 60)}:
              {Math.floor(extractedDuration % 60)
                .toString()
                .padStart(2, "0")}
            </div>
          )}
        </div>

        {/* Video Metadata & Actions */}
        <div className="flex-1 space-y-4 w-full text-center md:text-left">
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Video className="size-5 text-violet-400 shrink-0" />
              <h3 className="text-lg md:text-xl font-bold text-white truncate max-w-md tracking-tight">
                {file.name}
              </h3>
            </div>

            {/* Badges / Metadata */}
            <div className="mt-3 flex justify-center md:justify-start">
              <FileMetadata
                size={file.size}
                type={file.type}
                duration={extractedDuration}
                resolution={extractedResolution}
                lastModified={file.lastModified}
              />
            </div>
          </div>

          <p className="text-xs text-zinc-400">
            File validated locally. Click preview to check video playback or start upload to begin AI processing.
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
            <button
              onClick={onPreview}
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-100 hover:bg-white/15 hover:text-white transition-all backdrop-blur-md cursor-pointer"
            >
              <Play className="size-4 fill-current" />
              Preview Video
            </button>

            <button
              onClick={onStartUpload}
              type="button"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white shadow-xl shadow-violet-500/25 hover:opacity-90 hover:shadow-violet-500/40 transition-all cursor-pointer active:scale-95"
            >
              <Upload className="size-4" />
              Upload Video
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
