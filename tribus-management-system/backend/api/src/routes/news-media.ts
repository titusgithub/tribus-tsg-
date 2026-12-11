import { randomUUID } from "node:crypto";
import {
  GetObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import express, { Router } from "express";
import { z } from "zod";
import { ensureStorageBucket, getStorageBucket, getStorageClient } from "../config/storage.js";
import { authenticate, requirePermission } from "../middleware/authenticate.js";

const router = Router();
const imageTypes = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;
type ImageContentType = keyof typeof imageTypes;
const imageKeySchema = z.string().regex(
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(jpg|png|webp)$/i
);

function isImageContentType(value: string | undefined): value is ImageContentType {
  return value !== undefined && Object.prototype.hasOwnProperty.call(imageTypes, value);
}

function hasExpectedImageSignature(bytes: Buffer, contentType: ImageContentType): boolean {
  if (contentType === "image/jpeg") {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (contentType === "image/png") {
    return bytes.length >= 8 &&
      bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
  return bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP";
}

function isMissingObject(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;
  if ("name" in error && (error.name === "NoSuchKey" || error.name === "NotFound")) return true;
  return "$metadata" in error &&
    typeof error.$metadata === "object" &&
    error.$metadata !== null &&
    "httpStatusCode" in error.$metadata &&
    error.$metadata.httpStatusCode === 404;
}

router.get("/public/:filename", async (req, res) => {
  const parsed = imageKeySchema.safeParse(req.params.filename);
  if (!parsed.success) {
    res.status(404).end();
    return;
  }

  try {
    const result = await getStorageClient().send(new GetObjectCommand({
      Bucket: getStorageBucket(),
      Key: parsed.data,
    }));

    if (!result.Body) {
      res.status(404).end();
      return;
    }

    const bytes = await result.Body.transformToByteArray();
    res.setHeader("Content-Type", result.ContentType || "application/octet-stream");
    res.setHeader("Content-Length", String(bytes.byteLength));
    res.setHeader("Cache-Control", "public, max-age=86400, immutable");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.status(200).send(Buffer.from(bytes));
  } catch (error) {
    if (isMissingObject(error)) {
      res.status(404).end();
      return;
    }
    console.error("Unable to load news image:", error);
    res.status(503).json({ message: "News image is temporarily unavailable." });
  }
});

router.post(
  "/",
  authenticate,
  requirePermission("news.manage"),
  express.raw({ type: Object.keys(imageTypes), limit: "5mb" }),
  async (req, res) => {
    const contentType = req.get("content-type")?.split(";")[0].trim();
    if (!isImageContentType(contentType)) {
      res.status(415).json({ message: "Upload a JPEG, PNG, or WebP image." });
      return;
    }

    if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
      res.status(400).json({ message: "The uploaded image is empty." });
      return;
    }
    if (!hasExpectedImageSignature(req.body, contentType)) {
      res.status(400).json({ message: "The image data does not match its file type." });
      return;
    }

    try {
      await ensureStorageBucket();
      const key = `${randomUUID()}.${imageTypes[contentType]}`;
      await getStorageClient().send(new PutObjectCommand({
        Bucket: getStorageBucket(),
        Key: key,
        Body: req.body,
        ContentLength: req.body.length,
        ContentType: contentType,
        CacheControl: "public, max-age=86400, immutable",
      }));

      res.status(201).json({
        coverImageKey: key,
        coverImagePath: `/api/news/media/public/${key}`,
      });
    } catch (error) {
      console.error("Unable to upload news image:", error);
      res.status(503).json({ message: "Unable to upload image right now." });
    }
  }
);

export default router;
