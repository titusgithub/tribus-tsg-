import { Router } from "express";
import type { PoolClient } from "pg";
import { z } from "zod";
import { pool } from "../config/database.js";
import { authenticate, requirePermission } from "../middleware/authenticate.js";
import { slugify } from "../utils/slug.js";

const router = Router();
const imageKeySchema = z.string().regex(
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(jpg|png|webp)$/i
).nullable();
const galleryImageKeySchema = z.string().regex(
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(jpg|png|webp)$/i
);
const postSchema = z.object({
  title: z.string().trim().min(3).max(200),
  summary: z.string().trim().min(10).max(400),
  content: z.string().trim().min(20).max(50000),
  category: z.string().trim().min(2).max(80),
  coverImageKey: imageKeySchema.optional().default(null),
  galleryImageKeys: z.array(galleryImageKeySchema).max(10).optional().default([]),
  status: z.enum(["draft", "published"]),
}).superRefine((post, context) => {
  if (new Set(post.galleryImageKeys).size !== post.galleryImageKeys.length) {
    context.addIssue({
      code: "custom",
      path: ["galleryImageKeys"],
      message: "Gallery images must not be duplicated.",
    });
  }
  if (post.galleryImageKeys.length + (post.coverImageKey ? 1 : 0) > 10) {
    context.addIssue({
      code: "custom",
      path: ["galleryImageKeys"],
      message: "An article can have at most 10 images, including its cover image.",
    });
  }
});

function isUniqueViolation(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "23505";
}

async function uniqueSlug(
  client: PoolClient,
  title: string,
  excludeId?: string
): Promise<string> {
  const base = slugify(title);
  let suffix = 1;

  while (true) {
    const candidate = suffix === 1 ? base : `${base}-${suffix}`;
    const { rows } = await client.query<{ slug_taken: boolean }>(
      `SELECT EXISTS (
         SELECT 1 FROM news_posts
         WHERE slug = $1 AND ($2::uuid IS NULL OR id <> $2::uuid)
       ) AS slug_taken`,
      [candidate, excludeId || null]
    );
    if (!rows[0].slug_taken) return candidate;
    suffix += 1;
  }
}

async function saveGalleryImages(
  client: PoolClient,
  postId: string,
  imageKeys: string[]
): Promise<void> {
  await client.query("DELETE FROM news_post_images WHERE news_post_id = $1", [postId]);
  for (const [position, imageKey] of imageKeys.entries()) {
    await client.query(
      "INSERT INTO news_post_images (news_post_id, image_key, position) VALUES ($1, $2, $3)",
      [postId, imageKey, position]
    );
  }
}

router.use(authenticate);

router.get("/", requirePermission("news.view"), async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, title, slug, summary, content, category,
              cover_image_key AS "coverImageKey",
              CASE WHEN cover_image_key IS NULL THEN NULL
                   ELSE '/api/news/media/public/' || cover_image_key END AS "coverImagePath",
              COALESCE(
                (SELECT array_agg(image_key ORDER BY position)
                 FROM news_post_images
                 WHERE news_post_id = news_posts.id),
                ARRAY[]::varchar[]
              ) AS "galleryImageKeys",
              status, published_at AS "publishedAt", created_at AS "createdAt",
              updated_at AS "updatedAt"
       FROM news_posts
       ORDER BY created_at DESC`
    );
    res.json({ posts: rows });
  } catch (error) {
    console.error("Unable to load news posts:", error);
    res.status(500).json({ message: "Unable to load news posts." });
  }
});

router.post("/", requirePermission("news.manage"), async (req, res) => {
  const parsed = postSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Check the article details and try again." });
    return;
  }

  const actor = req.user;
  if (!actor) {
    res.status(401).json({ message: "Authentication required." });
    return;
  }
  if (parsed.data.status === "published" && !actor.permissions.includes("news.publish")) {
    res.status(403).json({ message: "You do not have permission to publish news." });
    return;
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const slug = await uniqueSlug(client, parsed.data.title);
    const { rows } = await client.query(
      `INSERT INTO news_posts
         (title, slug, summary, content, category, cover_image_key, status, published_at, author_user_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, title, slug, summary, content, category,
                 cover_image_key AS "coverImageKey",
                 CASE WHEN cover_image_key IS NULL THEN NULL
                      ELSE '/api/news/media/public/' || cover_image_key END AS "coverImagePath",
                 status, published_at AS "publishedAt", created_at AS "createdAt"`,
      [
        parsed.data.title,
        slug,
        parsed.data.summary,
        parsed.data.content,
        parsed.data.category,
        parsed.data.coverImageKey,
        parsed.data.status,
        parsed.data.status === "published" ? new Date() : null,
        actor.id,
      ]
    );
    await saveGalleryImages(client, rows[0].id, parsed.data.galleryImageKeys);
    await client.query(
      `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, ip_address, metadata)
       VALUES ($1, $2, 'news_post', $3, $4, $5::jsonb)`,
      [
        actor.id,
        parsed.data.status === "published" ? "news.published" : "news.draft.created",
        rows[0].id,
        req.ip || null,
        JSON.stringify({ slug }),
      ]
    );
    await client.query("COMMIT");
    res.status(201).json({
      post: { ...rows[0], galleryImageKeys: parsed.data.galleryImageKeys },
    });
  } catch (error) {
    await client.query("ROLLBACK");
    if (isUniqueViolation(error)) {
      res.status(409).json({ message: "A post with that title already exists. Try a more specific title." });
      return;
    }
    console.error("Unable to create news post:", error);
    res.status(500).json({ message: "Unable to create news post." });
  } finally {
    client.release();
  }
});

router.patch("/:id", requirePermission("news.manage"), async (req, res) => {
  const id = z.string().uuid().safeParse(req.params.id);
  const parsed = postSchema.safeParse(req.body);
  if (!id.success || !parsed.success) {
    res.status(400).json({ message: "Check the article details and try again." });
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
    const currentResult = await client.query<{ status: string }>(
      "SELECT status FROM news_posts WHERE id = $1 FOR UPDATE",
      [id.data]
    );
    const current = currentResult.rows[0];
    if (!current) {
      await client.query("ROLLBACK");
      res.status(404).json({ message: "News post not found." });
      return;
    }

    if (
      (current.status === "published" || parsed.data.status === "published") &&
      !actor.permissions.includes("news.publish")
    ) {
      await client.query("ROLLBACK");
      res.status(403).json({ message: "Publishing permission is required to change a published post." });
      return;
    }

    const slug = await uniqueSlug(client, parsed.data.title, id.data);
    const { rows } = await client.query(
      `UPDATE news_posts
       SET title = $1, slug = $2, summary = $3, content = $4, category = $5,
           cover_image_key = $6, status = $7,
           published_at = CASE
             WHEN $8 THEN COALESCE(published_at, NOW())
             ELSE NULL
           END,
           updated_at = NOW()
       WHERE id = $9
       RETURNING id, title, slug, summary, content, category,
                 cover_image_key AS "coverImageKey",
                 CASE WHEN cover_image_key IS NULL THEN NULL
                      ELSE '/api/news/media/public/' || cover_image_key END AS "coverImagePath",
                 status, published_at AS "publishedAt", created_at AS "createdAt",
                 updated_at AS "updatedAt"`,
      [
        parsed.data.title,
        slug,
        parsed.data.summary,
        parsed.data.content,
        parsed.data.category,
        parsed.data.coverImageKey,
        parsed.data.status,
        parsed.data.status === "published",
        id.data,
      ]
    );
    await saveGalleryImages(client, id.data, parsed.data.galleryImageKeys);
    await client.query(
      `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, ip_address, metadata)
       VALUES ($1, $2, 'news_post', $3, $4, $5::jsonb)`,
      [
        actor.id,
        parsed.data.status === "published" ? "news.updated" : "news.unpublished",
        id.data,
        req.ip || null,
        JSON.stringify({ slug }),
      ]
    );
    await client.query("COMMIT");
    res.json({
      post: { ...rows[0], galleryImageKeys: parsed.data.galleryImageKeys },
    });
  } catch (error) {
    await client.query("ROLLBACK");
    if (isUniqueViolation(error)) {
      res.status(409).json({ message: "A post with that title already exists. Try a more specific title." });
      return;
    }
    console.error("Unable to update news post:", error);
    res.status(500).json({ message: "Unable to update news post." });
  } finally {
    client.release();
  }
});

router.delete("/:id", requirePermission("news.manage"), async (req, res) => {
  const id = z.string().uuid().safeParse(req.params.id);
  if (!id.success) {
    res.status(400).json({ message: "Invalid news post." });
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
    const currentResult = await client.query<{ title: string; slug: string; status: string }>(
      "SELECT title, slug, status FROM news_posts WHERE id = $1 FOR UPDATE",
      [id.data]
    );
    const current = currentResult.rows[0];
    if (!current) {
      await client.query("ROLLBACK");
      res.status(404).json({ message: "News post not found." });
      return;
    }

    if (current.status === "published" && !actor.permissions.includes("news.publish")) {
      await client.query("ROLLBACK");
      res.status(403).json({ message: "Publishing permission is required to delete a published post." });
      return;
    }

    await client.query("DELETE FROM news_posts WHERE id = $1", [id.data]);
    await client.query(
      `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, ip_address, metadata)
       VALUES ($1, 'news.deleted', 'news_post', $2, $3, $4::jsonb)`,
      [
        actor.id,
        id.data,
        req.ip || null,
        JSON.stringify({ slug: current.slug, status: current.status }),
      ]
    );
    await client.query("COMMIT");
    res.json({ message: "News post deleted." });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Unable to delete news post:", error);
    res.status(500).json({ message: "Unable to delete news post." });
  } finally {
    client.release();
  }
});

export default router;
