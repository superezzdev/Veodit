import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <SignIn
      appearance={{
        elements: {
          rootBox: "w-full flex justify-center",
          card: "w-full max-w-md bg-zinc-950/80 glass border border-white/10 p-8 rounded-2xl shadow-2xl shadow-violet-500/10",
          headerTitle: "text-2xl font-bold text-white text-center",
          headerSubtitle: "text-sm text-zinc-400 text-center",
          socialButtonsBlockButton:
            "bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl h-11 transition-all",
          socialButtonsBlockButtonText: "text-sm font-medium text-zinc-200",
          dividerLine: "bg-white/10",
          dividerText: "text-xs text-zinc-500 uppercase tracking-widest",
          formFieldLabel: "text-xs font-medium text-zinc-300",
          formFieldInput:
            "h-11 rounded-xl bg-white/5 border border-white/10 px-4 text-sm text-white placeholder:text-zinc-600 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all outline-none",
          formButtonPrimary:
            "h-11 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-sm font-medium text-white hover:opacity-90 transition-all border-0 shadow-lg shadow-violet-500/20",
          footerActionLink:
            "text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors",
          identityPreviewText: "text-sm text-zinc-300 font-medium",
          identityPreviewEditButton: "text-xs text-violet-400 hover:text-violet-300",
        },
      }}
    />
  );
}
