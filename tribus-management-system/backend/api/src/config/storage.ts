import {
  CreateBucketCommand,
  HeadBucketCommand,
  S3Client,
} from "@aws-sdk/client-s3";

let client: S3Client | undefined;
let bucketReady: Promise<void> | undefined;

export function getStorageBucket(): string {
  return process.env.S3_BUCKET || "tribus-media";
}

export function getStorageClient(): S3Client {
  const accessKeyId = process.env.MINIO_ROOT_USER;
  const secretAccessKey = process.env.MINIO_ROOT_PASSWORD;

  if (!accessKeyId || !secretAccessKey) {
    throw new Error("MINIO_ROOT_USER and MINIO_ROOT_PASSWORD must be configured for media uploads.");
  }

  if (!client) {
    client = new S3Client({
      endpoint: process.env.S3_ENDPOINT || "http://127.0.0.1:9000",
      region: process.env.S3_REGION || "us-east-1",
      forcePathStyle: true,
      credentials: { accessKeyId, secretAccessKey },
    });
  }

  return client;
}

function isMissingBucket(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;
  if ("name" in error && (error.name === "NotFound" || error.name === "NoSuchBucket")) return true;
  return "$metadata" in error &&
    typeof error.$metadata === "object" &&
    error.$metadata !== null &&
    "httpStatusCode" in error.$metadata &&
    error.$metadata.httpStatusCode === 404;
}

export async function ensureStorageBucket(): Promise<void> {
  if (!bucketReady) {
    bucketReady = (async () => {
      const storageClient = getStorageClient();
      const Bucket = getStorageBucket();

      try {
        await storageClient.send(new HeadBucketCommand({ Bucket }));
      } catch (error) {
        if (!isMissingBucket(error)) throw error;
        try {
          await storageClient.send(new CreateBucketCommand({ Bucket }));
        } catch (createError) {
          if (
            typeof createError !== "object" ||
            createError === null ||
            !("name" in createError) ||
            (createError.name !== "BucketAlreadyExists" &&
              createError.name !== "BucketAlreadyOwnedByYou")
          ) {
            throw createError;
          }
        }
      }
    })().catch((error: unknown) => {
      bucketReady = undefined;
      throw error;
    });
  }

  await bucketReady;
}
