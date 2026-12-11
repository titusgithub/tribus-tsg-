import { Router } from "express";
import { pool } from "../config/database.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, slug, title, department, location, employment_type AS "employmentType",
              application_deadline AS "applicationDeadline", published_at AS "publishedAt"
       FROM career_openings
       WHERE status = 'published'
         AND (application_deadline IS NULL OR application_deadline >= CURRENT_DATE)
       ORDER BY published_at DESC
       LIMIT 100`
    );
    res.json({ openings: rows });
  } catch (error) {
    console.error("Unable to load public career openings:", error);
    res.status(500).json({ message: "Unable to load career openings." });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, slug, title, department, location, employment_type AS "employmentType",
              description, requirements,
              application_deadline AS "applicationDeadline", published_at AS "publishedAt"
       FROM career_openings
       WHERE slug = $1 AND status = 'published'
         AND (application_deadline IS NULL OR application_deadline >= CURRENT_DATE)`,
      [req.params.slug]
    );
    if (!rows[0]) {
      res.status(404).json({ message: "This position is not accepting applications." });
      return;
    }
    res.json({ opening: rows[0] });
  } catch (error) {
    console.error("Unable to load public career opening:", error);
    res.status(500).json({ message: "Unable to load this position." });
  }
});

export default router;
