import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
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
    <ClerkProvider
      appearance={
        {
          theme: dark,
          variables: {
            colorPrimary: "#8b5cf6",
            colorBackground: "#09090b",
            colorForeground: "#f4f4f5",
            colorMutedForeground: "#a1a1aa",
            colorInput: "rgba(255, 255, 255, 0.05)",
            colorInputForeground: "#ffffff",
            borderRadius: "0.75rem",
          },
          elements: {
            card: "glass border border-white/10 shadow-2xl shadow-violet-500/5 backdrop-blur-xl",
            navbar: "hidden",
            footer: "hidden",
          },
        } as any
      }
    >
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
    </ClerkProvider>
  );
}
