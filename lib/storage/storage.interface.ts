export interface UploadFileParams {
  key: string;
  body: Buffer | Uint8Array;
  contentType: string;
  metadata?: Record<string, string>;
}

export interface UploadResult {
  bucket: string;
  region: string;
  key: string;
  eTag: string;
  size: number;
}

export interface GenerateSignedUrlParams {
  key: string;
  expiresInSeconds?: number;
}

export interface StorageProvider {
  /**
   * Uploads a file to the storage provider.
   */
  uploadFile(params: UploadFileParams): Promise<UploadResult>;

  /**
   * Generates a signed URL for secure, temporary read access.
   */
  generateSignedUrl(params: GenerateSignedUrlParams): Promise<string>;

  /**
   * Verifies if an object exists at the given key.
   */
  verifyObjectExists(key: string): Promise<boolean>;
}
