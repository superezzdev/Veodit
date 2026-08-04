"use client";

import { useState, useCallback } from "react";
import { UploadDropzone } from "./upload-dropzone";
import { SelectedVideoCard } from "./selected-video-card";
import { VideoPreviewDialog } from "./video-preview-dialog";
import { UploadProgress } from "./upload-progress";
import { UploadSuccess } from "./upload-success";

export type UploadState = "idle" | "selected" | "uploading" | "success";

export function VideoUploadContainer() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [projectId, setProjectId] = useState<string | null>(null);
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [resolution, setResolution] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    setDuration(null);
    setResolution(null);
    setProjectId(null);
    setSignedUrl(null);
    setUploadState("selected");
  }, []);

  const handleMetadataExtracted = useCallback((dur: number, res: string) => {
    setDuration(dur);
    setResolution(res);
  }, []);

  // Real upload initialization triggering API & Inngest workflow
  const handleStartUpload = useCallback(async () => {
    if (!selectedFile) return;

    setIsInitializing(true);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: selectedFile.name,
          fileSize: selectedFile.size,
          mimeType: selectedFile.type || "video/mp4",
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to initialize upload");
      }

      const data = await res.json();
      setProjectId(data.projectId);
      setUploadState("uploading");
    } catch (err: any) {
      console.error("[Upload Start Error]:", err);
      alert(err.message || "Failed to start upload process");
    } finally {
      setIsInitializing(false);
    }
  }, [selectedFile]);

  const handleUploadComplete = useCallback(
    (result: { signedUrl?: string; projectId: string }) => {
      if (result.signedUrl) {
        setSignedUrl(result.signedUrl);
      }
      if (result.projectId) {
        setProjectId(result.projectId);
      }
      setUploadState("success");
    },
    []
  );

  const handleUploadCancel = useCallback(() => {
    setUploadState("selected");
  }, []);

  const handleReset = useCallback(() => {
    setSelectedFile(null);
    setProjectId(null);
    setSignedUrl(null);
    setDuration(null);
    setResolution(null);
    setUploadState("idle");
    setIsPreviewOpen(false);
  }, []);

  return (
    <div id="upload" className="w-full space-y-6">
      {/* State 1: Idle (Dropzone) */}
      {uploadState === "idle" && (
        <UploadDropzone onFileSelect={handleFileSelect} />
      )}

      {/* State 2: Selected File Card */}
      {uploadState === "selected" && selectedFile && (
        <SelectedVideoCard
          file={selectedFile}
          duration={duration}
          resolution={resolution}
          onMetadataExtracted={handleMetadataExtracted}
          onPreview={() => setIsPreviewOpen(true)}
          onChangeFile={handleReset}
          onStartUpload={handleStartUpload}
        />
      )}

      {/* State 3: Uploading Progress & Inngest Polling */}
      {uploadState === "uploading" && selectedFile && projectId && (
        <UploadProgress
          file={selectedFile}
          projectId={projectId}
          onComplete={handleUploadComplete}
          onCancel={handleUploadCancel}
        />
      )}

      {/* State 4: Upload Success & Preview Player */}
      {uploadState === "success" && selectedFile && (
        <UploadSuccess
          file={selectedFile}
          projectId={projectId || undefined}
          signedUrl={signedUrl || undefined}
          onUploadAnother={handleReset}
        />
      )}

      {/* Video Preview Modal Dialog */}
      <VideoPreviewDialog
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        file={selectedFile}
      />
    </div>
  );
}
