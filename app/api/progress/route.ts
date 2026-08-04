import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects } from "@/db/schema/projects";
import { eq, and } from "drizzle-orm";

export async function GET(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get("projectId");

    if (!projectId) {
      return NextResponse.json(
        { error: "projectId parameter is required" },
        { status: 400 }
      );
    }

    const [project] = await db
      .select()
      .from(projects)
      .where(
        and(eq(projects.projectId, projectId), eq(projects.userId, userId))
      );

    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      projectId: project.projectId,
      status: project.status,
      progress: project.progress,
      signedUrl: project.signedUrl,
      error: project.errorMessage,
      title: project.title,
      originalFileName: project.originalFileName,
      originalFileSize: project.originalFileSize,
      mimeType: project.mimeType,
      duration: project.duration,
      width: project.width,
      height: project.height,
      updatedAt: project.updatedAt,
    });
  } catch (error: any) {
    console.error("[API Progress Error]:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to fetch upload progress" },
      { status: 500 }
    );
  }
}
