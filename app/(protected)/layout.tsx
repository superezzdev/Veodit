import { auth } from "@clerk/nextjs/server";
import { ProtectedHeader } from "@/components/layout/ProtectedHeader";
import { syncUser } from "@/lib/auth/sync-user";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Resource-based server-side protection
  await auth.protect();

  // Automatically sync authenticated user to database (idempotent)
  await syncUser();

  return (
    <div className="min-h-screen flex flex-col bg-[#09090b]">
      <ProtectedHeader />
      <main className="flex-1 mx-auto w-full max-w-7xl px-6 py-8 md:py-12">
        {children}
      </main>
    </div>
  );
}

