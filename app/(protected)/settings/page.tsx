"use client";

import { useState } from "react";
import { Key, Monitor, Sparkles, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/dashboard/page-container";

export default function SettingsPage() {
  const [copied, setCopied] = useState(false);
  const apiKey = "veodit_live_89f2a019e481b7a2d3c90e1f2b4c6a8";

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageContainer
      title="Application & API Settings"
      description="Configure default AI video processing parameters, export presets, and API keys."
    >
      <div className="space-y-8 max-w-4xl">
        {/* AI Processing Settings */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 space-y-6 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20">
              <Sparkles className="size-5 text-violet-400" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">AI Auto-Cut Settings</h2>
              <p className="text-xs text-zinc-500">Customize how AI evaluates and slices video segments</p>
            </div>
          </div>

          <div className="space-y-4 pt-2 border-t border-white/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Automatic Silence Removal</p>
                <p className="text-xs text-zinc-500">Remove pauses longer than 0.5 seconds automatically</p>
              </div>
              <input type="checkbox" defaultChecked className="toggle accent-violet-500 size-4 rounded cursor-pointer" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Filler Word Removal</p>
                <p className="text-xs text-zinc-500">Detect and trim &quot;um&quot;, &quot;uh&quot;, and repeated hesitations</p>
              </div>
              <input type="checkbox" defaultChecked className="toggle accent-violet-500 size-4 rounded cursor-pointer" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Animated Auto Captions</p>
                <p className="text-xs text-zinc-500">Generate word-by-word highlighted subtitles</p>
              </div>
              <input type="checkbox" defaultChecked className="toggle accent-violet-500 size-4 rounded cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Default Export Settings */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 space-y-6 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20">
              <Monitor className="size-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">Export Defaults</h2>
              <p className="text-xs text-zinc-500">Set default rendering quality and aspect ratio</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-white/5">
            <div>
              <label className="text-xs font-medium text-zinc-300">Default Aspect Ratio</label>
              <select className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none">
                <option value="9:16" className="bg-zinc-900">9:16 (Shorts, Reels, TikTok)</option>
                <option value="1:1" className="bg-zinc-900">1:1 (Square)</option>
                <option value="16:9" className="bg-zinc-900">16:9 (Landscape)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-zinc-300">Export Resolution</label>
              <select className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none">
                <option value="4k" className="bg-zinc-900">4K Ultra HD (2160p)</option>
                <option value="1080p" className="bg-zinc-900">Full HD (1080p)</option>
                <option value="720p" className="bg-zinc-900">HD (720p)</option>
              </select>
            </div>
          </div>
        </div>

        {/* API Keys */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 space-y-6 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20">
              <Key className="size-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">API Access & Keys</h2>
              <p className="text-xs text-zinc-500">Integrate Veodit AI rendering pipeline into your applications</p>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-white/5">
            <label className="text-xs font-medium text-zinc-300">Live API Key</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={apiKey}
                className="h-10 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-mono text-zinc-300 outline-none"
              />
              <Button
                onClick={handleCopyKey}
                variant="outline"
                className="h-10 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium text-zinc-200"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 mr-1 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5 mr-1" />
                    Copy
                  </>
                )}
              </Button>
            </div>
            <p className="text-[11px] text-zinc-500">
              Keep your API keys confidential. Do not expose them in public frontend repositories.
            </p>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
