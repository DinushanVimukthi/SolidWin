import { S3Client, PutObjectCommand, HeadBucketCommand } from "@aws-sdk/client-s3";
import crypto from "node:crypto";

export interface GarageConfig {
  endpoint: string;
  region: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
  publicUrl: string;
}

export function getGarageConfig(): GarageConfig | null {
  const endpoint = process.env.GARAGE_S3_ENDPOINT?.trim();
  const bucket = process.env.GARAGE_S3_BUCKET?.trim();
  const accessKeyId = process.env.GARAGE_S3_ACCESS_KEY?.trim();
  const secretAccessKey = process.env.GARAGE_S3_SECRET_KEY?.trim();

  if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) {
    return null;
  }

  const region = process.env.GARAGE_S3_REGION?.trim() || "garage";
  const publicUrl = (process.env.GARAGE_PUBLIC_URL?.trim() || `${endpoint.replace(/\/$/, "")}/${bucket}`).replace(/\/$/, "");

  return { endpoint, region, bucket, accessKeyId, secretAccessKey, publicUrl };
}

let cachedClient: { key: string; client: S3Client } | null = null;

function getS3Client(config: GarageConfig): S3Client {
  const cacheKey = `${config.endpoint}|${config.region}|${config.accessKeyId}`;
  if (cachedClient && cachedClient.key === cacheKey) {
    return cachedClient.client;
  }
  const client = new S3Client({
    region: config.region,
    endpoint: config.endpoint,
    forcePathStyle: true,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });
  cachedClient = { key: cacheKey, client };
  return client;
}

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "asset";
}

function sanitizeFolder(folder: string): string {
  return folder
    .toLowerCase()
    .replace(/[^a-z0-9/_-]+/g, "")
    .replace(/^\/+|\/+$/g, "") || "general";
}

export async function uploadToGarage(params: {
  buffer: Buffer;
  filename: string;
  contentType: string;
  folder?: string;
}): Promise<{ url: string; key: string }> {
  const config = getGarageConfig();
  if (!config) {
    throw new Error("Garage S3 storage is not configured. Set GARAGE_S3_ENDPOINT, GARAGE_S3_BUCKET, GARAGE_S3_ACCESS_KEY, and GARAGE_S3_SECRET_KEY.");
  }

  const folder = sanitizeFolder(params.folder || "general");
  const cleanName = sanitizeFilename(params.filename);
  const uniqueId = crypto.randomBytes(6).toString("hex");
  const key = `${folder}/${Date.now()}-${uniqueId}-${cleanName}`;

  const client = getS3Client(config);
  await client.send(
    new PutObjectCommand({
      Bucket: config.bucket,
      Key: key,
      Body: params.buffer,
      ContentType: params.contentType,
      CacheControl: "public, max-age=31536000, immutable",
    })
  );

  return {
    key,
    url: `${config.publicUrl}/${key}`,
  };
}

export async function checkGarageStatus() {
  const missing = [
    !process.env.GARAGE_S3_ENDPOINT?.trim() && "GARAGE_S3_ENDPOINT",
    !process.env.GARAGE_S3_BUCKET?.trim() && "GARAGE_S3_BUCKET",
    !process.env.GARAGE_S3_ACCESS_KEY?.trim() && "GARAGE_S3_ACCESS_KEY",
    !process.env.GARAGE_S3_SECRET_KEY?.trim() && "GARAGE_S3_SECRET_KEY",
  ].filter(Boolean) as string[];

  const config = getGarageConfig();
  if (!config) {
    return { configured: false, missing, bucketReachable: false };
  }

  try {
    const client = getS3Client(config);
    await client.send(new HeadBucketCommand({ Bucket: config.bucket }));
    return {
      configured: true,
      missing: [],
      bucketReachable: true,
      endpoint: config.endpoint,
      region: config.region,
      bucket: config.bucket,
      publicUrl: config.publicUrl,
    };
  } catch (err) {
    return {
      configured: true,
      missing: [],
      bucketReachable: false,
      endpoint: config.endpoint,
      region: config.region,
      bucket: config.bucket,
      publicUrl: config.publicUrl,
      error: err instanceof Error ? err.message : "Failed to reach Garage bucket",
    };
  }
}
