import { Router } from "express";
import { pool } from "../config/database.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT title, slug, summary, category,
              CASE WHEN cover_image_key IS NULL THEN NULL
                   ELSE '/api/news/media/public/' || cover_image_key END AS "coverImagePath",
              published_at AS "publishedAt"
       FROM news_posts
       WHERE status = 'published'
       ORDER BY published_at DESC
       LIMIT 50`
    );
    res.json({ posts: rows });
  } catch (error) {
    console.error("Unable to load public news:", error);
    res.status(500).json({ message: "Unable to load news." });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT title, slug, summary, content, category,
              CASE WHEN cover_image_key IS NULL THEN NULL
                   ELSE '/api/news/media/public/' || cover_image_key END AS "coverImagePath",
              COALESCE(
                (SELECT array_agg(image_key ORDER BY position)
                 FROM news_post_images
                 WHERE news_post_id = news_posts.id),
                ARRAY[]::varchar[]
              ) AS "galleryImageKeys",
              published_at AS "publishedAt"
       FROM news_posts
       WHERE slug = $1 AND status = 'published'`,
      [req.params.slug]
    );
    if (!rows[0]) {
      res.status(404).json({ message: "News article not found." });
      return;
    }
    res.json({ post: rows[0] });
  } catch (error) {
    console.error("Unable to load public news article:", error);
    res.status(500).json({ message: "Unable to load this article." });
  }
});

export default router;
