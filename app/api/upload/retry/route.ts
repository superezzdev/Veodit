import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects, ProjectStatus } from "@/db/schema/projects";
import { eq, and } from "drizzle-orm";
import { inngest } from "@/inngest/client";
import { EVENTS } from "@/inngest/events";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { projectId } = body;

    if (!projectId) {
      return NextResponse.json(
        { error: "projectId is required for retry" },
        { status: 400 }
      );
    }

    const [existing] = await db
      .select()
      .from(projects)
      .where(
        and(eq(projects.projectId, projectId), eq(projects.userId, userId))
      );

    if (!existing) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    // Reset status to CREATED, progress to 0, clear error
    const [updated] = await db
      .update(projects)
      .set({
        status: ProjectStatus.CREATED,
        progress: 0,
        errorMessage: null,
        failedAt: null,
        updatedAt: new Date(),
      })
      .where(eq(projects.projectId, projectId))
      .returning();

    // Trigger Inngest event again
    await inngest.send({
      name: EVENTS.VIDEO_UPLOAD_REQUESTED,
      data: {
        projectId: updated.projectId,
        userId: updated.userId,
        originalFileName: updated.originalFileName,
        originalFileSize: updated.originalFileSize,
        mimeType: updated.mimeType,
        title: updated.title,
      },
    });

    return NextResponse.json({
      success: true,
      projectId: updated.projectId,
      status: updated.status,
      progress: updated.progress,
    });
  } catch (error: any) {
    console.error("[API Upload Retry Error]:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to retry upload" },
      { status: 500 }
    );
  }
}
