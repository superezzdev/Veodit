"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Play, Pause, Volume2, VolumeX, Maximize, Film } from "lucide-react";
import { formatDuration } from "./file-metadata";

export interface VideoPreviewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  file: File | null;
}

export function VideoPreviewDialog({ isOpen, onClose, file }: VideoPreviewDialogProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  // Manage Object URL for playback
  useEffect(() => {
    if (file && isOpen) {
      const url = URL.createObjectURL(file);
      setObjectUrl(url);
      setIsPlaying(false);
      setCurrentTime(0);

      return () => {
        URL.revokeObjectURL(url);
        setObjectUrl(null);
      };
    }
  }, [file, isOpen]);

  // Keyboard shortcut listener (Escape to close, Space to play/pause)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === " " && document.activeElement?.tagName !== "BUTTON") {
        e.preventDefault();
        togglePlay();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isPlaying]);

  if (!isOpen || !file) return null;

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 md:p-8 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 shadow-2xl shadow-violet-500/20">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400">
              <Film className="size-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white truncate max-w-md">
                {file.name}
              </h3>
              <p className="text-xs text-zinc-400">Video Preview</p>
            </div>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="flex size-9 items-center justify-center rounded-xl bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            aria-label="Close preview"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Video Player Container */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center">
          {objectUrl ? (
            <video
              ref={videoRef}
              src={objectUrl}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={() => setIsPlaying(false)}
              onClick={togglePlay}
              className="h-full w-full object-contain cursor-pointer"
            />
          ) : (
            <div className="flex items-center gap-2 text-zinc-500">
              <span className="text-sm font-mono">Loading video...</span>
            </div>
          )}
        </div>

        {/* Custom Video Controls Bar */}
        <div className="border-t border-white/10 bg-zinc-900/90 p-4 space-y-3">
          {/* Progress Scrubber */}
          <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
            <span>{formatDuration(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-lg bg-white/15 accent-violet-500 focus:outline-none"
            />
            <span>{formatDuration(duration)}</span>
          </div>

          {/* Buttons Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                type="button"
                className="flex size-9 items-center justify-center rounded-xl bg-violet-600 text-white hover:bg-violet-500 transition-colors shadow-md shadow-violet-600/30 cursor-pointer"
              >
                {isPlaying ? <Pause className="size-4 fill-current" /> : <Play className="size-4 fill-current translate-x-0.5" />}
              </button>

              <button
                onClick={toggleMute}
                type="button"
                className="flex size-9 items-center justify-center rounded-xl bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>

            <button
              onClick={toggleFullscreen}
              type="button"
              className="flex size-9 items-center justify-center rounded-xl bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <Maximize className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
