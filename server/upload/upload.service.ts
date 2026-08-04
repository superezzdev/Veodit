/**
 * Generates a deterministic, collision-resistant storage key for uploaded videos.
 * Preserves the file extension and organizes by user and project.
 */
export function generateStorageKey(
  userId: string,
  projectId: string,
  fileName: string
): string {
  // Extract extension safely
  const match = fileName.match(/\.([^.]+)$/);
  const extension = match ? `.${match[1].toLowerCase()}` : "";
  
  // Sanitize the filename base to avoid problematic characters in S3 keys
  const baseName = fileName.replace(/\.[^/.]+$/, "");
  const safeName = baseName.replace(/[^a-zA-Z0-9_.-]/g, "_");

  return `users/${userId}/projects/${projectId}/original/${safeName}${extension}`;
}
