import { UserProfile } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          User Profile & Security
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Manage your account credentials, security preferences, and active sessions.
        </p>
      </div>

      <div className="flex justify-center">
        <UserProfile
          appearance={
            {
              baseTheme: dark,
              elements: {
                rootBox: "w-full flex justify-center",
                card: "w-full bg-zinc-950/80 glass border border-white/10 p-6 rounded-3xl shadow-2xl shadow-violet-500/5",
                navbar: "border-r border-white/10 pr-4",
                navbarButton:
                  "text-sm text-zinc-400 hover:text-white rounded-xl transition-colors",
                navbarButtonActive:
                  "bg-violet-500/10 text-violet-300 font-semibold",
                headerTitle: "text-xl font-bold text-white",
                headerSubtitle: "text-xs text-zinc-400",
                profilePage: "gap-6",
                sectionTitleText: "text-sm font-semibold text-white",
                formButtonPrimary:
                  "h-10 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-sm font-medium text-white hover:opacity-90 transition-all border-0",
              },
            } as any
          }
        />
      </div>
    </div>
  );
}
