import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Veodit — AI-Powered Video Editing | Transform Long Videos into Viral Shorts",
  description:
    "Open-source AI video editor that automatically converts long-form videos into engaging short-form content for YouTube Shorts, Instagram Reels, and TikTok.",
  keywords: [
    "AI video editing",
    "short-form content",
    "YouTube Shorts",
    "Instagram Reels",
    "TikTok",
    "video editor",
    "open source",
    "auto captions",
    "AI clips",
  ],
  openGraph: {
    title: "Veodit — AI-Powered Video Editing",
    description:
      "Transform long-form videos into viral short-form content with AI. Open source and free to start.",
    siteName: "Veodit",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veodit — AI-Powered Video Editing",
    description:
      "Transform long-form videos into viral short-form content with AI.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "dark h-full antialiased",
        inter.variable,
        geistMono.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col bg-[#09090b]">
        {children}
      </body>
    </html>
  );
}
