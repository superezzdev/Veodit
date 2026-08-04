import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import {
  StorageProvider,
  UploadFileParams,
  UploadResult,
  GenerateSignedUrlParams,
} from "./storage.interface";

export class S3StorageProvider implements StorageProvider {
  private _s3Client?: S3Client;
  private get s3Client(): S3Client {
    if (!this._s3Client) {
      const region = process.env.AWS_REGION!;
      const accessKeyId = process.env.AWS_ACCESS_KEY_ID!;
      const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY!;

      if (!region || !accessKeyId || !secretAccessKey) {
        throw new Error(
          "Missing required AWS S3 credentials in environment variables."
        );
      }

      this._s3Client = new S3Client({
        region,
        credentials: {
          accessKeyId,
          secretAccessKey,
        },
      });
    }
    return this._s3Client;
  }

  private get bucket(): string {
    const bucketName = process.env.AWS_S3_BUCKET;
    if (!bucketName) {
      throw new Error("Missing AWS_S3_BUCKET in environment variables.");
    }
    return bucketName;
  }

  private get region(): string {
    const regionName = process.env.AWS_REGION;
    if (!regionName) {
      throw new Error("Missing AWS_REGION in environment variables.");
    }
    return regionName;
  }

  async uploadFile(params: UploadFileParams): Promise<UploadResult> {
    const { key, body, contentType, metadata } = params;

    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
      Metadata: metadata,
    });

    const response = await this.s3Client.send(command);

    if (!response.ETag) {
      throw new Error("Failed to receive ETag from S3 upload.");
    }

    return {
      bucket: this.bucket,
      region: this.region,
      key,
      eTag: response.ETag,
      size: body.length,
    };
  }

  async generateSignedUrl(params: GenerateSignedUrlParams): Promise<string> {
    const { key, expiresInSeconds = 86400 } = params;

    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });

    return await getSignedUrl(this.s3Client, command, {
      expiresIn: expiresInSeconds,
    });
  }

  async verifyObjectExists(key: string): Promise<boolean> {
    try {
      const command = new HeadObjectCommand({
        Bucket: this.bucket,
        Key: key,
      });

      await this.s3Client.send(command);
      return true;
    } catch (error: any) {
      if (error.name === "NotFound") {
        return false;
      }
      throw error;
    }
  }
}
