import Link from "next/link";
import {
  Clapperboard,
  Search,
  Upload,
  Play,
  Download,
  MoreVertical,
  Sparkles,
} from "lucide-react";
import { PageContainer } from "@/components/dashboard/page-container";

export default function VideosPage() {
  const videos = [
    {
      id: "v1",
      title: "Tech Podcast Ep. 42 - AI & Future of Code",
      duration: "48:12",
      clips: 6,
      status: "Ready",
      date: "2 hours ago",
      resolution: "4K",
    },
    {
      id: "v2",
      title: "Product Launch Livestream Demo",
      duration: "1:15:30",
      clips: 10,
      status: "Processing",
      date: "5 hours ago",
      resolution: "1080p",
    },
    {
      id: "v3",
      title: "React 19 Deep Dive & Server Actions",
      duration: "32:45",
      clips: 4,
      status: "Ready",
      date: "1 day ago",
      resolution: "4K",
    },
    {
      id: "v4",
      title: "Designing Modern UI with Tailwind v4",
      duration: "24:10",
      clips: 3,
      status: "Ready",
      date: "3 days ago",
      resolution: "1080p",
    },
    {
      id: "v5",
      title: "Fullstack Architecture Keynote 2026",
      duration: "55:00",
      clips: 8,
      status: "Draft",
      date: "4 days ago",
      resolution: "4K",
    },
  ];

  return (
    <PageContainer
      title="My Videos"
      description="Manage, export, and preview your generated AI short clips and long-form projects."
      action={
        <Link
          href="/dashboard#upload"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition-all shadow-md shadow-violet-500/20 active:scale-95"
        >
          <Upload className="size-4" />
          <span>Upload Video</span>
        </Link>
      }
    >
      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search videos by title..."
            className="w-full h-10 rounded-xl border border-white/10 bg-white/5 pl-9 pr-4 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {["All Videos", "Ready", "Processing", "Drafts"].map((tab, idx) => (
            <button
              key={tab}
              type="button"
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                idx === 0
                  ? "bg-violet-500/15 text-violet-300 border border-violet-500/30 font-semibold"
                  : "bg-white/5 text-zinc-400 border border-white/5 hover:text-white hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Videos Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <div
            key={video.id}
            className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden hover:border-violet-500/30 hover:bg-white/[0.04] transition-all duration-300"
          >
            {/* Thumbnail Placeholder */}
            <div className="relative aspect-video w-full bg-zinc-900 overflow-hidden flex items-center justify-center border-b border-white/5">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent z-10" />
              <Clapperboard className="size-10 text-zinc-700 group-hover:scale-110 group-hover:text-violet-400/80 transition-all duration-300" />
              
              {/* Play Overlay Button */}
              <div className="absolute z-20 flex size-12 items-center justify-center rounded-full bg-violet-600/90 text-white opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 shadow-lg shadow-violet-500/30 cursor-pointer">
                <Play className="size-5 ml-0.5" />
              </div>

              {/* Status Badge */}
              <div className="absolute top-3 left-3 z-20">
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                    video.status === "Ready"
                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                      : video.status === "Processing"
                      ? "bg-amber-500/15 text-amber-300 border-amber-500/30 animate-pulse"
                      : "bg-white/10 text-zinc-400 border-white/10"
                  }`}
                >
                  {video.status}
                </span>
              </div>

              {/* Resolution Badge */}
              <div className="absolute top-3 right-3 z-20">
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-zinc-950/80 text-zinc-300 border border-white/10">
                  {video.resolution}
                </span>
              </div>

              {/* Duration Tag */}
              <div className="absolute bottom-2 right-2 z-20">
                <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-zinc-950/90 text-zinc-300">
                  {video.duration}
                </span>
              </div>
            </div>

            {/* Video Meta Info */}
            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors line-clamp-1">
                  {video.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1 flex items-center gap-2">
                  <span>{video.clips} AI Clips Generated</span>
                  <span>&bull;</span>
                  <span>{video.date}</span>
                </p>
              </div>

              {/* Actions Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs text-zinc-400">
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-violet-400 hover:text-violet-300 transition-colors"
                >
                  <Sparkles className="size-3.5" />
                  <span>View Clips</span>
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Download video"
                    className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <Download className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="More options"
                    className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <MoreVertical className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
