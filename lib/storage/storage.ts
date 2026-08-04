import { S3StorageProvider } from "./s3-storage";
import { StorageProvider } from "./storage.interface";

// Initialize the storage provider.
// This can be easily swapped for a different provider (e.g., Cloudflare R2) in the future.
export const storage: StorageProvider = new S3StorageProvider();
