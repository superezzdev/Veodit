import { inngest } from "../client";
import { db } from "@/db";
import { projects, ProjectStatus } from "@/db/schema/projects";
import { eq, and } from "drizzle-orm";
import { storage } from "@/lib/storage/storage";
import { generateStorageKey } from "@/server/upload/upload.service";
import { VideoUploadRequestedPayload } from "../types";
import { EVENTS } from "../events";

export const uploadVideoWorkflow = inngest.createFunction(
  {
    id: "upload-video-workflow",
    name: "Upload Video Workflow",
    triggers: [{ event: EVENTS.VIDEO_UPLOAD_REQUESTED }],
  },
  async ({
    event,
    step,
  }: {
    event: { data: VideoUploadRequestedPayload };
    step: any;
  }) => {
    const {
      projectId,
      userId,
      originalFileName,
      originalFileSize,
      mimeType,
      fileBufferBase64,
    } = event.data;

    try {
      // Step 1: Validate Request
      await step.run("validate-request", async () => {
        const [existing] = await db
          .select()
          .from(projects)
          .where(
            and(eq(projects.projectId, projectId), eq(projects.userId, userId))
          );

        if (!existing) {
          throw new Error(
            `Project with ID ${projectId} not found for user ${userId}`
          );
        }

        if (!originalFileName || originalFileSize <= 0) {
          throw new Error("Invalid file details provided in event payload");
        }

        if (!fileBufferBase64) {
          throw new Error("No file data provided in event payload");
        }

        return {
          id: existing.id,
          projectId: existing.projectId,
          userId: existing.userId,
          title: existing.title,
        };
      });

      // Step 2: Update Status -> QUEUED
      await step.run("update-status-queued", async () => {
        await db
          .update(projects)
          .set({
            status: ProjectStatus.QUEUED,
            progress: 15,
            updatedAt: new Date(),
          })
          .where(eq(projects.projectId, projectId));

        return { status: ProjectStatus.QUEUED, progress: 15 };
      });

      // Step 3: Upload Video to AWS S3
      const uploadResult = await step.run("upload-video-to-s3", async () => {
        // Mark status as UPLOADING (50% progress)
        await db
          .update(projects)
          .set({
            status: ProjectStatus.UPLOADING,
            progress: 50,
            updatedAt: new Date(),
          })
          .where(eq(projects.projectId, projectId));

        const storageKey = generateStorageKey(userId, projectId, originalFileName);

        // Convert base64 buffer back to binary
        const fileBuffer = Buffer.from(fileBufferBase64!, "base64");

        const result = await storage.uploadFile({
          key: storageKey,
          body: fileBuffer,
          contentType: mimeType,
          metadata: {
            projectId,
            userId,
            originalFileName,
          },
        });

        return result;
      });

      // Step 4: Verify Upload
      await step.run("verify-upload", async () => {
        const exists = await storage.verifyObjectExists(uploadResult.key);
        if (!exists) {
          throw new Error(`Upload verification failed for key: ${uploadResult.key}`);
        }
        return { verified: true };
      });

      // Step 5: Generate Signed URL
      const signedUrl = await step.run("generate-signed-url", async () => {
        await db
          .update(projects)
          .set({
            progress: 75,
            updatedAt: new Date(),
          })
          .where(eq(projects.projectId, projectId));

        const url = await storage.generateSignedUrl({
          key: uploadResult.key,
          expiresInSeconds: 86400, // 24 hours
        });

        return url;
      });

      // Step 6: Extract Metadata (Placeholder structured for future AI processing pipeline)
      const videoMetadata = await step.run("extract-metadata", async () => {
        await db
          .update(projects)
          .set({
            progress: 85,
            updatedAt: new Date(),
          })
          .where(eq(projects.projectId, projectId));

        return {
          duration: 42.5, // Mock data for now until ffmpeg integration
          width: 1920,
          height: 1080,
          codec: "h264",
          fps: 30.0,
        };
      });

      // Step 7: Save Storage Information & Finalize Database Update -> UPLOADED
      const finalProject = await step.run("save-storage-info", async () => {
        const [updated] = await db
          .update(projects)
          .set({
            storageKey: uploadResult.key,
            storageBucket: uploadResult.bucket,
            storageRegion: uploadResult.region,
            signedUrl,
            status: ProjectStatus.UPLOADED,
            progress: 100,
            duration: videoMetadata.duration,
            width: videoMetadata.width,
            height: videoMetadata.height,
            codec: videoMetadata.codec,
            fps: videoMetadata.fps,
            errorMessage: null,
            failedAt: null,
            updatedAt: new Date(),
          })
          .where(eq(projects.projectId, projectId))
          .returning();

        return updated;
      });

      return {
        success: true,
        projectId: finalProject.projectId,
        status: finalProject.status,
        progress: finalProject.progress,
        signedUrl: finalProject.signedUrl,
        storageKey: finalProject.storageKey,
      };
    } catch (error: any) {
      const errorMessage = error?.message || "Upload workflow execution failed";

      await step.run("record-failure", async () => {
        await db
          .update(projects)
          .set({
            status: ProjectStatus.FAILED,
            errorMessage,
            failedAt: new Date(),
            updatedAt: new Date(),
          })
          .where(eq(projects.projectId, projectId));
      });

      throw error;
    }
  }
);
