import { GetObjectCommand } from "@aws-sdk/client-s3";
import { Router } from "express";
import { z } from "zod";
import { pool } from "../config/database.js";
import { getStorageBucket, getStorageClient } from "../config/storage.js";
import { authenticate, requirePermission } from "../middleware/authenticate.js";

const router = Router();
const statusSchema = z.object({
  status: z.enum(["new", "reviewing", "shortlisted", "rejected", "hired"]),
});

router.use(authenticate);

router.get("/", requirePermission("applications.view"), async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT a.id, a.opening_id AS "openingId", a.opening_title AS "openingTitle",
              a.applicant_name AS "applicantName", a.email, a.phone, a.message, a.status,
              a.created_at AS "createdAt", a.updated_at AS "updatedAt",
              COALESCE((
                SELECT json_agg(json_build_object(
                  'id', d.id,
                  'documentType', d.document_type,
                  'originalName', d.original_name,
                  'sizeBytes', d.size_bytes,
                  'uploadedAt', d.uploaded_at
                ) ORDER BY d.uploaded_at)
                FROM career_application_documents d
                WHERE d.application_id = a.id
              ), '[]'::json) AS documents
       FROM career_applications a
       ORDER BY a.created_at DESC
       LIMIT 250`
    );
    res.json({ applications: rows });
  } catch (error) {
    console.error("Unable to load career applications:", error);
    res.status(500).json({ message: "Unable to load career applications." });
  }
});

function contentDisposition(originalName: string): string {
  const fallback = originalName
    .replace(/[^\x20-\x7e]/g, "_")
    .replace(/["\\;]/g, "_");
  const encodedName = encodeURIComponent(originalName).replace(/[!'()*]/g, (character) =>
    `%${character.charCodeAt(0).toString(16).toUpperCase()}`
  );
  return `attachment; filename="${fallback || "application-document"}"; filename*=UTF-8''${encodedName}`;
}

router.get(
  "/:applicationId/documents/:documentId",
  requirePermission("applications.view"),
  requirePermission("applications.documents.download"),
  async (req, res) => {
    const applicationId = z.string().uuid().safeParse(req.params.applicationId);
    const documentId = z.string().uuid().safeParse(req.params.documentId);
    if (!applicationId.success || !documentId.success) {
      res.status(400).json({ message: "Invalid application document." });
      return;
    }

    try {
      const { rows } = await pool.query<{
        storage_key: string;
        original_name: string;
        content_type: string;
        size_bytes: number;
      }>(
        `SELECT storage_key, original_name, content_type, size_bytes
         FROM career_application_documents
         WHERE application_id = $1 AND id = $2`,
        [applicationId.data, documentId.data]
      );
      const document = rows[0];
      if (!document) {
        res.status(404).json({ message: "Application document not found." });
        return;
      }

      const result = await getStorageClient().send(new GetObjectCommand({
        Bucket: getStorageBucket(),
        Key: document.storage_key,
      }));
      if (!result.Body) {
        console.error("Application document is missing from storage:", document.storage_key);
        res.status(503).json({ message: "Application document is temporarily unavailable." });
        return;
      }

      const bytes = await result.Body.transformToByteArray();
      res.setHeader("Content-Type", document.content_type);
      res.setHeader("Content-Length", String(document.size_bytes));
      res.setHeader("Content-Disposition", contentDisposition(document.original_name));
      res.setHeader("Cache-Control", "private, no-store");
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.status(200).send(Buffer.from(bytes));
    } catch (error) {
      console.error("Unable to download career application document:", error);
      res.status(503).json({ message: "Application document is temporarily unavailable." });
    }
  }
);

router.patch("/:id/status", requirePermission("applications.manage"), async (req, res) => {
  const id = z.string().uuid().safeParse(req.params.id);
  const parsed = statusSchema.safeParse(req.body);
  if (!id.success || !parsed.success) {
    res.status(400).json({ message: "Invalid application or status." });
    return;
  }
  const actorId = req.user?.id;
  if (!actorId) {
    res.status(401).json({ message: "Authentication required." });
    return;
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      `UPDATE career_applications
       SET status = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING id, status, updated_at AS "updatedAt"`,
      [parsed.data.status, id.data]
    );
    if (!rows[0]) {
      await client.query("ROLLBACK");
      res.status(404).json({ message: "Application not found." });
      return;
    }
    await client.query(
      `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, ip_address, metadata)
       VALUES ($1, 'application.status.updated', 'career_application', $2, $3, $4::jsonb)`,
      [actorId, id.data, req.ip || null, JSON.stringify({ status: parsed.data.status })]
    );
    await client.query("COMMIT");
    res.json({ application: rows[0] });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Unable to update career application:", error);
    res.status(500).json({ message: "Unable to update application." });
  } finally {
    client.release();
  }
});

export default router;
