import { auth } from "@clerk/nextjs/server";
import { syncUser } from "@/lib/auth/sync-user";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Server-side authentication protection
  await auth.protect();

  // Automatically sync authenticated user to database (idempotent)
  await syncUser();

  return <DashboardLayout>{children}</DashboardLayout>;
}
