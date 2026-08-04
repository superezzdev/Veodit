"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { Upload, Film, FileUp, Sparkles, AlertCircle } from "lucide-react";
import { scaleIn } from "@/lib/animations";

export interface UploadDropzoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

const ACCEPTED_EXTENSIONS = ["MP4", "MOV", "AVI", "MKV", "WEBM"];
const ACCEPTED_MIME_TYPES = "video/mp4,video/quicktime,video/x-msvideo,video/x-matroska,video/webm";
const MAX_SIZE_LABEL = "10 GB";

export function UploadDropzone({ onFileSelect, disabled = false }: UploadDropzoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFile = (file: File) => {
    setErrorMsg(null);
    if (!file.type.startsWith("video/") && !ACCEPTED_EXTENSIONS.some((ext) => file.name.toUpperCase().endsWith(ext))) {
      setErrorMsg("Please select a valid video file (MP4, MOV, AVI, MKV, or WEBM).");
      return;
    }
    onFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      handleFile(droppedFile);
      e.dataTransfer.clearData();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const triggerFilePicker = () => {
    if (disabled) return;
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerFilePicker();
    }
  };

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="Upload video dropzone. Press Enter or Space to select a video file."
        onClick={triggerFilePicker}
        onKeyDown={handleKeyDown}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`group relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-8 md:p-14 text-center transition-all duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
          isDragOver
            ? "border-violet-500 bg-violet-500/10 scale-[1.01] shadow-2xl shadow-violet-500/20"
            : "border-white/15 bg-white/[0.02] hover:border-violet-500/50 hover:bg-white/[0.04] shadow-xl shadow-black/40"
        } ${disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""}`}
      >
        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_MIME_TYPES}
          onChange={handleInputChange}
          className="sr-only"
          tabIndex={-1}
        />

        {/* Ambient Hover Glow */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-violet-500/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Large Animated Icon Badge */}
        <div className="relative mb-6">
          <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 opacity-20 blur-lg transition-all group-hover:opacity-60 group-hover:blur-xl" />
          <div className="relative flex size-20 items-center justify-center rounded-2xl border border-white/10 bg-zinc-900/90 text-violet-400 shadow-xl group-hover:scale-110 group-hover:text-white group-hover:bg-gradient-to-br group-hover:from-violet-600 group-hover:to-cyan-500 transition-all duration-300">
            {isDragOver ? (
              <FileUp className="size-10 animate-bounce text-white" />
            ) : (
              <Upload className="size-10 transition-transform group-hover:-translate-y-1" />
            )}
          </div>
        </div>

        {/* Messaging */}
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
          {isDragOver ? "Drop your video right here!" : "Drag & Drop your video here"}
        </h2>
        <p className="mt-2 text-sm text-zinc-400 max-w-md">
          or <span className="text-violet-400 font-medium group-hover:underline">Choose a file</span> from your computer
        </p>

        {/* Action Button */}
        <div className="mt-6">
          <span className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 group-hover:shadow-violet-500/40 group-hover:scale-105 transition-all">
            <Film className="size-4" />
            Choose Video
          </span>
        </div>

        {/* Formats & Size Limit Footer */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400">
          <span className="text-zinc-500 font-medium mr-1">Supported formats:</span>
          {ACCEPTED_EXTENSIONS.map((ext) => (
            <span
              key={ext}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {ext}
            </span>
          ))}
          <span className="mx-2 text-zinc-600">•</span>
          <span className="inline-flex items-center gap-1 text-zinc-400 font-medium">
            Max size: <strong className="text-zinc-200 font-semibold">{MAX_SIZE_LABEL}</strong>
          </span>
        </div>

        {/* AI Ready Indicator */}
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-[11px] font-medium text-violet-300">
          <Sparkles className="size-3 text-violet-400" />
          <span>Ready for AI Auto-Cut, Captions & Highlight Detection</span>
        </div>

        {/* Error message (if any) */}
        {errorMsg && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-medium text-rose-300">
            <AlertCircle className="size-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
