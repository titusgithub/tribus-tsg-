import { Router } from "express";
import type { PoolClient } from "pg";
import { z } from "zod";
import { pool } from "../config/database.js";
import { authenticate, requirePermission } from "../middleware/authenticate.js";
import { slugify } from "../utils/slug.js";

const router = Router();
const dateSchema = z.string().nullable().refine((value) => {
  if (value === null) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}, "Enter a valid application deadline.");
const openingSchema = z.object({
  title: z.string().trim().min(3).max(200),
  department: z.string().trim().min(2).max(100),
  location: z.string().trim().min(2).max(150),
  employmentType: z.string().trim().min(2).max(80),
  description: z.string().trim().min(20).max(20000),
  requirements: z.string().trim().min(10).max(12000),
  applicationDeadline: dateSchema,
  status: z.enum(["draft", "published", "closed"]),
});

function isUniqueViolation(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "23505";
}

async function uniqueSlug(client: PoolClient, title: string, excludeId?: string): Promise<string> {
  const base = slugify(title, "career");
  let suffix = 1;
  while (true) {
    const candidate = suffix === 1 ? base : `${base}-${suffix}`;
    const { rows } = await client.query<{ slug_taken: boolean }>(
      `SELECT EXISTS (
         SELECT 1 FROM career_openings
         WHERE slug = $1 AND ($2::uuid IS NULL OR id <> $2::uuid)
       ) AS slug_taken`,
      [candidate, excludeId || null]
    );
    if (!rows[0].slug_taken) return candidate;
    suffix += 1;
  }
}

router.use(authenticate);

router.get("/", requirePermission("careers.view"), async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, slug, title, department, location,
              employment_type AS "employmentType", description, requirements,
              application_deadline AS "applicationDeadline", status,
              published_at AS "publishedAt", created_at AS "createdAt",
              updated_at AS "updatedAt"
       FROM career_openings
       ORDER BY created_at DESC`
    );
    res.json({ openings: rows });
  } catch (error) {
    console.error("Unable to load career openings:", error);
    res.status(500).json({ message: "Unable to load career openings." });
  }
});

router.post("/", requirePermission("careers.manage"), async (req, res) => {
  const parsed = openingSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Check the position details and try again." });
    return;
  }
  const actor = req.user;
  if (!actor) {
    res.status(401).json({ message: "Authentication required." });
    return;
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const slug = await uniqueSlug(client, parsed.data.title);
    const { rows } = await client.query(
      `INSERT INTO career_openings
         (slug, title, department, location, employment_type, description,
          requirements, application_deadline, status, published_at, author_user_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9,
               CASE WHEN $10 THEN NOW() ELSE NULL END, $11)
       RETURNING id, slug, title, department, location,
                 employment_type AS "employmentType", description, requirements,
                 application_deadline AS "applicationDeadline", status,
                 published_at AS "publishedAt", created_at AS "createdAt",
                 updated_at AS "updatedAt"`,
      [
        slug,
        parsed.data.title,
        parsed.data.department,
        parsed.data.location,
        parsed.data.employmentType,
        parsed.data.description,
        parsed.data.requirements,
        parsed.data.applicationDeadline,
        parsed.data.status,
        parsed.data.status === "published",
        actor.id,
      ]
    );
    await client.query(
      `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, ip_address, metadata)
       VALUES ($1, $2, 'career_opening', $3, $4, $5::jsonb)`,
      [
        actor.id,
        parsed.data.status === "published" ? "career.published" : "career.created",
        rows[0].id,
        req.ip || null,
        JSON.stringify({ slug }),
      ]
    );
    await client.query("COMMIT");
    res.status(201).json({ opening: rows[0] });
  } catch (error) {
    await client.query("ROLLBACK");
    if (isUniqueViolation(error)) {
      res.status(409).json({ message: "A position with that title already exists." });
      return;
    }
    console.error("Unable to create career opening:", error);
    res.status(500).json({ message: "Unable to create career opening." });
  } finally {
    client.release();
  }
});

router.patch("/:id", requirePermission("careers.manage"), async (req, res) => {
  const id = z.string().uuid().safeParse(req.params.id);
  const parsed = openingSchema.safeParse(req.body);
  if (!id.success || !parsed.success) {
    res.status(400).json({ message: "Check the position details and try again." });
    return;
  }
  const actor = req.user;
  if (!actor) {
    res.status(401).json({ message: "Authentication required." });
    return;
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const slug = await uniqueSlug(client, parsed.data.title, id.data);
    const { rows } = await client.query(
      `UPDATE career_openings
       SET slug = $1, title = $2, department = $3, location = $4,
           employment_type = $5, description = $6, requirements = $7,
           application_deadline = $8, status = $9,
           published_at = CASE
             WHEN $10 AND published_at IS NULL THEN NOW()
             WHEN $11 THEN NULL
             ELSE published_at
           END,
           updated_at = NOW()
       WHERE id = $12
       RETURNING id, slug, title, department, location,
                 employment_type AS "employmentType", description, requirements,
                 application_deadline AS "applicationDeadline", status,
                 published_at AS "publishedAt", created_at AS "createdAt",
                 updated_at AS "updatedAt"`,
      [
        slug,
        parsed.data.title,
        parsed.data.department,
        parsed.data.location,
        parsed.data.employmentType,
        parsed.data.description,
        parsed.data.requirements,
        parsed.data.applicationDeadline,
        parsed.data.status,
        parsed.data.status === "published",
        parsed.data.status === "draft",
        id.data,
      ]
    );
    if (!rows[0]) {
      await client.query("ROLLBACK");
      res.status(404).json({ message: "Career opening not found." });
      return;
    }
    await client.query(
      `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, ip_address, metadata)
       VALUES ($1, $2, 'career_opening', $3, $4, $5::jsonb)`,
      [
        actor.id,
        parsed.data.status === "published" ? "career.updated" : "career.closed_or_drafted",
        id.data,
        req.ip || null,
        JSON.stringify({ slug, status: parsed.data.status }),
      ]
    );
    await client.query("COMMIT");
    res.json({ opening: rows[0] });
  } catch (error) {
    await client.query("ROLLBACK");
    if (isUniqueViolation(error)) {
      res.status(409).json({ message: "A position with that title already exists." });
      return;
    }
    console.error("Unable to update career opening:", error);
    res.status(500).json({ message: "Unable to update career opening." });
  } finally {
    client.release();
  }
});

export default router;
