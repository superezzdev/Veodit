import {
  Scissors,
  VolumeX,
  MessageSquareX,
  Captions,
  Sparkles,
  ZoomIn,
  Lightbulb,
  TrendingUp,
  Music,
  Monitor,
  Ratio,
  PlaySquare,
  Camera,
  Clapperboard,
  Layers,
  Upload,
  Cpu,
  Download,
} from "lucide-react";

import type {
  NavLink,
  Feature,
  WorkflowStep,
  PricingTier,
  FAQItem,
  FooterSection,
  ComparisonItem,
  GitHubRepoData,
} from "@/types";

// ── Navigation ─────────────────────────────────────────────────────────

export const NAV_LINKS: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

// ── Features ───────────────────────────────────────────────────────────

export const FEATURES: Feature[] = [
  {
    icon: Scissors,
    title: "AI Auto Cut",
    description:
      "Automatically identify the best moments in your long-form content and cut them into standalone clips ready for publishing.",
  },
  {
    icon: VolumeX,
    title: "Remove Silence",
    description:
      "Detect and strip dead air from your videos. Keep the pace tight and your audience hooked from start to finish.",
  },
  {
    icon: MessageSquareX,
    title: "Remove Filler Words",
    description:
      'Eliminate "ums," "uhs," and repeated phrases automatically. Your content sounds polished without manual editing.',
  },
  {
    icon: Captions,
    title: "Auto Captions",
    description:
      "Generate accurate, beautifully styled captions with word-level highlighting. Boost engagement and accessibility instantly.",
  },
  {
    icon: Sparkles,
    title: "Motion Graphics",
    description:
      "Add dynamic lower thirds, transitions, and animated text overlays that match the energy of your content.",
  },
  {
    icon: ZoomIn,
    title: "Auto Zoom",
    description:
      "Intelligent zoom tracking follows the speaker and highlights key moments, creating a cinematic feel automatically.",
  },
  {
    icon: Lightbulb,
    title: "AI Highlights",
    description:
      "Our AI scores every segment of your video and surfaces the most engaging moments — the ones your audience will share.",
  },
  {
    icon: TrendingUp,
    title: "Viral Clip Detection",
    description:
      "Predict which clips have the highest potential to go viral using engagement pattern analysis and trend matching.",
  },
  {
    icon: Music,
    title: "Background Music",
    description:
      "Choose from a curated library of royalty-free tracks that auto-sync to the mood and pacing of your clips.",
  },
  {
    icon: Monitor,
    title: "Export 4K",
    description:
      "Render your final clips in stunning 4K resolution. No quality loss, no compression artifacts — just crystal-clear output.",
  },
  {
    icon: Ratio,
    title: "Multiple Aspect Ratios",
    description:
      "Instantly reframe your content for 9:16, 1:1, 4:5, and 16:9. One video, every platform covered.",
  },
  {
    icon: PlaySquare,
    title: "YouTube Shorts",
    description:
      "One-click export optimized for YouTube Shorts with proper metadata, thumbnails, and format requirements.",
  },
  {
    icon: Camera,
    title: "Instagram Reels",
    description:
      "Export clips tailored for Instagram Reels with the right dimensions, bitrate, and duration limits.",
  },
  {
    icon: Clapperboard,
    title: "TikTok Ready",
    description:
      "Create TikTok-optimized content with trending format support, sound sync, and vertical-first rendering.",
  },
  {
    icon: Layers,
    title: "DaVinci Resolve Export",
    description:
      "Export your AI-generated edits as DaVinci Resolve projects for advanced post-production workflows.",
    comingSoon: true,
  },
];

// ── Workflow Steps ─────────────────────────────────────────────────────

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: 1,
    icon: Upload,
    title: "Upload Your Video",
    description:
      "Drop your long-form video — podcast, stream, lecture, or vlog. We support all major formats up to 4K.",
  },
  {
    step: 2,
    icon: Cpu,
    title: "AI Processes & Edits",
    description:
      "Our AI analyzes speech, visuals, and engagement signals to identify the best clips and apply professional edits.",
  },
  {
    step: 3,
    icon: Download,
    title: "Export & Publish",
    description:
      "Review AI suggestions, fine-tune if needed, and export directly to YouTube Shorts, Reels, TikTok, or your local drive.",
  },
];

// ── Pricing ────────────────────────────────────────────────────────────

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Free",
    description: "For creators getting started with AI editing",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "5 videos per month",
      "720p export quality",
      "Auto captions",
      "AI Auto Cut",
      "Remove silence",
      "Community support",
      "Watermark on exports",
    ],
    cta: "Start Free",
    highlighted: true,
    badge: "Open Source",
  },
  {
    name: "Pro",
    description: "For creators who want unlimited power",
    monthlyPrice: 19,
    yearlyPrice: 15,
    features: [
      "Unlimited videos",
      "4K export quality",
      "All AI features",
      "No watermark",
      "Priority rendering",
      "Custom branding",
      "Priority support",
      "API access",
    ],
    cta: "Upgrade to Pro",
  },
  {
    name: "Team",
    description: "For teams and self-hosted deployments",
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      "Everything in Pro",
      "5 team members",
      "Self-host option",
      "SSO & SAML",
      "Admin dashboard",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
  },
];

// ── Comparison ─────────────────────────────────────────────────────────

export const COMPARISON_ITEMS: ComparisonItem[] = [
  { label: "Hours of manual editing", traditional: true, ai: false },
  { label: "Automatic silence removal", traditional: false, ai: true },
  { label: "AI-powered clip selection", traditional: false, ai: true },
  { label: "Auto-generated captions", traditional: false, ai: true },
  { label: "One-click multi-platform export", traditional: false, ai: true },
  { label: "Requires editing experience", traditional: true, ai: false },
  { label: "Consistent professional quality", traditional: false, ai: true },
  { label: "Process videos in minutes", traditional: false, ai: true },
];

// ── FAQ ────────────────────────────────────────────────────────────────

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Is Veodit really free to use?",
    answer:
      "Yes! Veodit is open source and offers a generous free tier. You can process up to 5 videos per month with core AI features at no cost. The source code is available on GitHub for self-hosting.",
  },
  {
    question: "What video formats does Veodit support?",
    answer:
      "Veodit supports all major video formats including MP4, MOV, AVI, MKV, and WebM. You can upload videos up to 4K resolution. We handle the conversion and optimization automatically.",
  },
  {
    question: "How accurate are the AI-generated captions?",
    answer:
      "Our caption engine achieves over 95% accuracy across multiple languages. It supports word-level timing for animated captions and automatically handles speaker detection and punctuation.",
  },
  {
    question: "Can I self-host Veodit?",
    answer:
      "Absolutely. Veodit is open source and can be self-hosted on your own infrastructure. The Team plan includes dedicated support for self-hosted deployments, including Docker and Kubernetes guides.",
  },
  {
    question: "How does the AI decide which clips to create?",
    answer:
      "Our AI analyzes multiple signals: speech patterns, visual engagement, audio energy, topic transitions, and audience retention patterns from similar content. You always get the final say before exporting.",
  },
  {
    question: "What platforms can I export to?",
    answer:
      "Veodit exports directly to YouTube Shorts, Instagram Reels, and TikTok with platform-specific optimizations. You can also export to your local drive in any aspect ratio and resolution up to 4K.",
  },
  {
    question: "Is there an API available?",
    answer:
      "Yes, Pro and Team plans include full API access. You can integrate Veodit's AI editing capabilities into your own workflows, automate batch processing, and build custom integrations.",
  },
  {
    question: "How long does it take to process a video?",
    answer:
      "Processing time depends on the video length and selected features. A typical 1-hour video is analyzed and clipped in under 5 minutes. Pro users get priority rendering for even faster turnaround.",
  },
];

// ── GitHub Repo ────────────────────────────────────────────────────────

export const GITHUB_REPO: GitHubRepoData = {
  owner: "superezzdev",
  repo: "Veodit",
  url: "https://github.com/superezzdev/Veodit",
  stars: 128,
  forks: 24,
  language: "TypeScript",
  description:
    "Open-source AI-powered video editing platform. Transform long-form videos into engaging short-form content.",
};

// ── Footer ─────────────────────────────────────────────────────────────

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Changelog", href: "#" },
      { label: "Roadmap", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#", external: true },
      { label: "API Reference", href: "#", external: true },
      { label: "Blog", href: "#" },
      { label: "Community", href: "#", external: true },
      { label: "Support", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
];

// ── Trusted By logos (text-based placeholders) ─────────────────────────

export const TRUSTED_BY_LOGOS = [
  "Streamline",
  "CreatorLab",
  "VidFlow",
  "ContentHQ",
  "MediaStack",
  "ClipForge",
  "EditPro",
  "FrameWorks",
];
