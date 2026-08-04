import {
  CalendarClock,
  Plus,
  PlaySquare,
  Camera,
  Video,
  Clock,
  Share2,
} from "lucide-react";
import { PageContainer } from "@/components/dashboard/page-container";

export default function SchedulePage() {
  const scheduledPosts = [
    {
      id: "sp1",
      title: "Short #1 - AI Breakthroughs 2026",
      platform: "YouTube Shorts",
      platformIcon: PlaySquare,
      scheduledTime: "Today at 6:00 PM",
      status: "Queued",
      color: "text-red-400",
    },
    {
      id: "sp2",
      title: "Reel #2 - Top 5 Coding Hacks",
      platform: "Instagram Reels",
      platformIcon: Camera,
      scheduledTime: "Tomorrow at 10:00 AM",
      status: "Queued",
      color: "text-pink-400",
    },
    {
      id: "sp3",
      title: "TikTok Clip - React 19 Compiler",
      platform: "TikTok",
      platformIcon: Video,
      scheduledTime: "Friday, Aug 8 at 4:30 PM",
      status: "Draft",
      color: "text-cyan-400",
    },
  ];

  return (
    <PageContainer
      title="Schedule Post"
      description="Plan, automate, and publish your generated AI video clips across social platforms."
      action={
        <button
          type="button"
          onClick={() => alert("Post scheduling feature coming soon!")}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition-all shadow-md shadow-violet-500/20 active:scale-95"
        >
          <Plus className="size-4" />
          <span>Schedule New Post</span>
        </button>
      }
    >
      {/* Social Platforms Integration Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { name: "YouTube Shorts", icon: PlaySquare, status: "Connected", handle: "@veodit_official", color: "text-red-400" },
          { name: "Instagram Reels", icon: Camera, status: "Connected", handle: "@veodit.ai", color: "text-pink-400" },
          { name: "TikTok", icon: Video, status: "Connected", handle: "@veodit_clips", color: "text-cyan-400" },
          { name: "LinkedIn & X", icon: Share2, status: "Not Connected", handle: "Connect Account", color: "text-zinc-500" },
        ].map((platform, idx) => {
          const Icon = platform.icon;
          const isConnected = platform.status === "Connected";
          return (
            <div
              key={idx}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 backdrop-blur-md flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 ${platform.color}`}>
                  <Icon className="size-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{platform.name}</h3>
                  <p className="text-xs text-zinc-400">{platform.handle}</p>
                </div>
              </div>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                  isConnected
                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                    : "bg-white/5 text-zinc-500 border-white/10"
                }`}
              >
                {platform.status}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Publishing Schedule Queue */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Scheduled Posts List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <CalendarClock className="size-4 text-violet-400" />
              Publishing Queue
            </h3>
            <span className="text-xs text-zinc-400">3 posts scheduled</span>
          </div>

          <div className="space-y-3">
            {scheduledPosts.map((post) => {
              const Icon = post.platformIcon;
              return (
                <div
                  key={post.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 hover:border-violet-500/30 hover:bg-white/[0.04] transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 ${post.color}`}>
                      <Icon className="size-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{post.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-zinc-400 mt-1">
                        <span className="flex items-center gap-1 text-zinc-300">
                          <Clock className="size-3 text-violet-400" />
                          {post.scheduledTime}
                        </span>
                        <span>&bull;</span>
                        <span>{post.platform}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        post.status === "Queued"
                          ? "bg-violet-500/15 text-violet-300 border border-violet-500/30"
                          : "bg-white/10 text-zinc-400 border border-white/10"
                      }`}
                    >
                      {post.status}
                    </span>
                    <button
                      type="button"
                      className="text-xs font-medium text-zinc-400 hover:text-white px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Schedule Insights / Best Times to Post */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-4">
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <Clock className="size-4 text-cyan-400" />
              Recommended Post Times
            </h3>
            <p className="text-xs text-zinc-400">
              AI recommendations based on your audience engagement history.
            </p>
            <div className="space-y-2">
              {[
                { day: "Today", time: "6:00 PM - 8:00 PM", score: "High Engagement" },
                { day: "Tomorrow", time: "10:00 AM - 12:00 PM", score: "Peak Audience" },
                { day: "Friday", time: "4:30 PM - 7:00 PM", score: "Optimal" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 text-xs"
                >
                  <div>
                    <p className="font-semibold text-white">{item.day}</p>
                    <p className="text-zinc-400">{item.time}</p>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {item.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
