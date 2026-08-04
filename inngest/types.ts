export interface VideoUploadRequestedPayload {
  projectId: string;
  userId: string;
  originalFileName: string;
  originalFileSize: number;
  mimeType: string;
  title?: string;
  fileBufferBase64?: string;
}

export interface VideoUploadCompletedPayload {
  projectId: string;
  userId: string;
  storageKey: string;
  storageBucket: string;
  signedUrl: string;
}

export interface VideoUploadFailedPayload {
  projectId: string;
  userId: string;
  error: string;
}

export type VeoditEvents = {
  "video/upload.requested": {
    data: VideoUploadRequestedPayload;
  };
  "video/upload.completed": {
    data: VideoUploadCompletedPayload;
  };
  "video/upload.failed": {
    data: VideoUploadFailedPayload;
  };
};
