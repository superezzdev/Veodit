import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects, ProjectStatus } from "@/db/schema/projects";
import { inngest } from "@/inngest/client";
import { EVENTS } from "@/inngest/events";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { fileName, fileSize, mimeType, fileData } = body;

    if (!fileName || !fileSize || !mimeType) {
      return NextResponse.json(
        { error: "Missing required file parameters" },
        { status: 400 }
      );
    }

    // Generate unique project ID formatted as proj_xxxxxxxxx
    const randomSuffix = Math.random().toString(36).substring(2, 11);
    const projectId = `proj_${randomSuffix}`;
    const title = fileName.replace(/\.[^/.]+$/, "");

    // 1. Create initial Project record in Postgres database
    const [newProject] = await db
      .insert(projects)
      .values({
        projectId,
        userId,
        title,
        originalFileName: fileName,
        originalFileSize: fileSize,
        mimeType,
        status: ProjectStatus.CREATED,
        progress: 0,
      })
      .returning();

    // 2. Trigger Inngest workflow via event
    await inngest.send({
      name: EVENTS.VIDEO_UPLOAD_REQUESTED,
      data: {
        projectId,
        userId,
        originalFileName: fileName,
        originalFileSize: fileSize,
        mimeType,
        title,
        fileBufferBase64: fileData || undefined,
      },
    });

    return NextResponse.json({
      success: true,
      projectId: newProject.projectId,
      status: newProject.status,
      progress: newProject.progress,
      createdAt: newProject.createdAt,
    });
  } catch (error: any) {
    console.error("[API Upload Error]:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to initialize video upload project" },
      { status: 500 }
    );
  }
}
