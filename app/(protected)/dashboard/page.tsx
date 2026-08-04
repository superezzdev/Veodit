import { currentUser } from "@clerk/nextjs/server";
import { getUserDisplayName } from "@/lib/clerk";
import { PageContainer } from "@/components/dashboard/page-container";
import { UploadHero, VideoUploadContainer, FeatureGrid } from "@/components/upload";

export default async function DashboardPage() {
  const user = await currentUser();
  const displayName = getUserDisplayName(user);
  const firstName = user?.firstName || displayName;

  return (
    <PageContainer>
      <div className="space-y-12 pb-12 max-w-6xl mx-auto">
        {/* 1. Welcome Hero */}
        <UploadHero userName={firstName} />

        {/* 2. Upload Interface (Dropzone -> Selected -> Progress -> Success) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                Upload Studio
              </h2>
              <p className="text-xs text-zinc-400">
                Select or drag a long video to start generating AI short clips.
              </p>
            </div>
          </div>

          <VideoUploadContainer />
        </section>

        {/* 3. Empty State / Future Features Grid */}
        <FeatureGrid />
      </div>
    </PageContainer>
  );
}
