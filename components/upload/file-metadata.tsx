"use client";

import { HardDrive, Clock, Monitor, FileVideo, Calendar } from "lucide-react";

export interface FileMetadataProps {
  size: number; // bytes
  type: string;
  duration?: number | null; // seconds
  resolution?: string | null; // e.g. "1920x1080"
  lastModified?: number | null; // timestamp ms
  className?: string;
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (!bytes || bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export function formatDuration(seconds: number): string {
  if (!seconds || isNaN(seconds)) return "--:--";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;

  if (hrs > 0) {
    return `${hrs}:${remMins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${remMins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function formatFileType(mimeType: string, filename?: string): string {
  if (filename) {
    const ext = filename.split(".").pop()?.toUpperCase();
    if (ext) return ext;
  }
  if (!mimeType) return "VIDEO";
  if (mimeType.includes("mp4")) return "MP4";
  if (mimeType.includes("quicktime")) return "MOV";
  if (mimeType.includes("webm")) return "WEBM";
  if (mimeType.includes("matroska") || mimeType.includes("mkv")) return "MKV";
  if (mimeType.includes("avi") || mimeType.includes("x-msvideo")) return "AVI";
  return mimeType.split("/")[1]?.toUpperCase() || "VIDEO";
}

export function formatDate(timestampMs?: number | null): string {
  if (!timestampMs) return "";
  return new Date(timestampMs).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function FileMetadata({
  size,
  type,
  duration,
  resolution,
  lastModified,
  className = "",
}: FileMetadataProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2 text-xs ${className}`}>
      {/* File Format Badge */}
      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-2.5 py-1 font-mono font-medium text-violet-300">
        <FileVideo className="size-3.5 text-violet-400" />
        {formatFileType(type)}
      </span>

      {/* File Size */}
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-medium text-zinc-300">
        <HardDrive className="size-3.5 text-zinc-400" />
        {formatBytes(size)}
      </span>

      {/* Video Duration (if extracted) */}
      {duration != null && duration > 0 && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono font-medium text-zinc-300">
          <Clock className="size-3.5 text-cyan-400" />
          {formatDuration(duration)}
        </span>
      )}

      {/* Video Resolution (if extracted) */}
      {resolution && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono font-medium text-zinc-300">
          <Monitor className="size-3.5 text-emerald-400" />
          {resolution}
        </span>
      )}

      {/* Last Modified */}
      {lastModified && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-zinc-400">
          <Calendar className="size-3.5 text-zinc-500" />
          {formatDate(lastModified)}
        </span>
      )}
    </div>
  );
}
