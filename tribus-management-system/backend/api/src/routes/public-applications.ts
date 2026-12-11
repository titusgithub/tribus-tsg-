import { randomUUID } from "node:crypto";
import { extname } from "node:path";
import type { RequestHandler } from "express";
import {
  DeleteObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import multer from "multer";
import { Router } from "express";
import type { PoolClient } from "pg";
import { z } from "zod";
import { pool } from "../config/database.js";
import { ensureStorageBucket, getStorageBucket, getStorageClient } from "../config/storage.js";
import { publicSubmissionRateLimit } from "../middleware/public-rate-limit.js";

const router = Router();
const fileTypes = {
  ".pdf": "application/pdf",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
} as const;
type DocumentType = "resume" | "supporting";
type UploadedDocument = {
  file: Express.Multer.File;
  documentType: DocumentType;
  storageKey: string;
  originalName: string;
  contentType: (typeof fileTypes)[keyof typeof fileTypes];
};

const applicationSchema = z.object({
  openingId: z.string().uuid(),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().default(""),
  message: z.string().trim().min(20).max(5000),
  website: z.string().max(200).optional().default(""),
});

const uploadDocuments = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 5,
    fields: 6,
    parts: 12,
    fieldSize: 20000,
  },
  fileFilter: (_req, file, callback) => {
    const extension = extname(file.originalname).toLowerCase() as keyof typeof fileTypes;
    if (!fileTypes[extension] || fileTypes[extension] !== file.mimetype) {
      callback(new Error("Upload PDF or DOCX documents only."));
      return;
    }
    callback(null, true);
  },
}).fields([
  { name: "resume", maxCount: 1 },
  { name: "supportingDocuments", maxCount: 4 },
]);

const parseDocuments: RequestHandler = (req, res, next) => {
  uploadDocuments(req, res, (error: unknown) => {
    if (!error) {
      next();
      return;
    }
    if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
      res.status(413).json({ message: "Each document must be 5 MB or smaller." });
      return;
    }
    if (error instanceof multer.MulterError) {
      res.status(400).json({ message: "Upload one PDF or DOCX résumé and up to four supporting documents." });
      return;
    }
    res.status(400).json({
      message: error instanceof Error ? error.message : "The uploaded documents could not be read.",
    });
  });
};

function isValidDocument(file: Express.Multer.File): boolean {
  const extension = extname(file.originalname).toLowerCase();
  if (extension === ".pdf") {
    return file.buffer.length >= 5 && file.buffer.subarray(0, 5).toString("ascii") === "%PDF-";
  }
  return extension === ".docx" &&
    file.buffer.length >= 4 &&
    file.buffer.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]));
}

function safeOriginalName(name: string): string {
  const sanitized = name
    .replace(/[\\/]/g, "_")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
  const extension = extname(sanitized).toLowerCase();
  const fallback = `application-document${extension}`;
  if (!sanitized) return fallback;
  const truncated = sanitized.slice(0, 255);
  if (truncated.toLowerCase().endsWith(extension)) return truncated;
  return `${truncated.slice(0, 255 - extension.length)}${extension}`;
}

async function removeUploadedDocuments(documents: UploadedDocument[]): Promise<void> {
  const client = getStorageClient();
  for (const document of documents) {
    try {
      await client.send(new DeleteObjectCommand({
        Bucket: getStorageBucket(),
        Key: document.storageKey,
      }));
    } catch (error) {
      console.error("Unable to remove an unlinked application document:", error);
    }
  }
}

router.post("/", publicSubmissionRateLimit, parseDocuments, async (req, res) => {
  const parsed = applicationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Please check your application details and try again." });
    return;
  }
  if (parsed.data.website) {
    res.status(202).json({ message: "Application received." });
    return;
  }

  const requestFiles = req.files as
    | Record<string, Express.Multer.File[]>
    | undefined;
  const resume = requestFiles?.resume?.[0];
  const supportingFiles = requestFiles?.supportingDocuments ?? [];
  if (!resume) {
    res.status(400).json({ message: "Please attach your résumé as a PDF or DOCX file." });
    return;
  }

  const submittedFiles: { file: Express.Multer.File; documentType: DocumentType }[] = [
    { file: resume, documentType: "resume" },
    ...supportingFiles.map((file): { file: Express.Multer.File; documentType: DocumentType } => ({
      file,
      documentType: "supporting",
    })),
  ];
  const documents: UploadedDocument[] = submittedFiles.map(({ file, documentType }) => {
    const extension = extname(file.originalname).toLowerCase() as keyof typeof fileTypes;
    return {
      file,
      documentType,
      storageKey: `application-documents/${randomUUID()}${extension}`,
      originalName: safeOriginalName(file.originalname),
      contentType: fileTypes[extension],
    };
  });

  const invalidDocument = documents.find(({ file }) => !isValidDocument(file));
  if (invalidDocument) {
    res.status(400).json({ message: "A document does not match its PDF or DOCX file type." });
    return;
  }

  const storedDocuments: UploadedDocument[] = [];
  let client: PoolClient | undefined;
  let transactionStarted = false;
  let applicationCreated = false;
  try {
    await ensureStorageBucket();
    const storageClient = getStorageClient();
    for (const document of documents) {
      await storageClient.send(new PutObjectCommand({
        Bucket: getStorageBucket(),
        Key: document.storageKey,
        Body: document.file.buffer,
        ContentLength: document.file.size,
        ContentType: document.contentType,
        ContentDisposition: "attachment",
        CacheControl: "private, no-store",
      }));
      storedDocuments.push(document);
    }

    client = await pool.connect();
    await client.query("BEGIN");
    transactionStarted = true;
    const { rows } = await client.query(
      `INSERT INTO career_applications
         (opening_id, opening_title, applicant_name, email, phone, message, source_ip, user_agent)
       SELECT id, title, $2, $3, $4, $5, $6, $7
       FROM career_openings
       WHERE id = $1 AND status = 'published'
         AND (application_deadline IS NULL OR application_deadline >= CURRENT_DATE)
       RETURNING id`,
      [
        parsed.data.openingId,
        parsed.data.name,
        parsed.data.email.toLowerCase(),
        parsed.data.phone || null,
        parsed.data.message,
        req.ip || null,
        req.get("user-agent") || null,
      ]
    );
    if (!rows[0]) {
      await client.query("ROLLBACK");
      transactionStarted = false;
      res.status(404).json({ message: "This position is no longer accepting applications." });
      return;
    }
    const applicationId = rows[0].id as string;
    for (const document of documents) {
      await client.query(
        `INSERT INTO career_application_documents
           (application_id, document_type, storage_key, original_name, content_type, size_bytes)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          applicationId,
          document.documentType,
          document.storageKey,
          document.originalName,
          document.contentType,
          document.file.size,
        ]
      );
    }
    await client.query("COMMIT");
    transactionStarted = false;
    applicationCreated = true;
    res.status(201).json({ message: "Your application and documents have been received." });
  } catch (error) {
    if (client && transactionStarted) {
      await client.query("ROLLBACK");
    }
    console.error("Unable to save public career application:", error);
    res.status(500).json({ message: "Unable to submit your application and documents right now." });
  } finally {
    if (!applicationCreated && storedDocuments.length > 0) {
      await removeUploadedDocuments(storedDocuments);
    }
    client?.release();
  }
});

export default router;
