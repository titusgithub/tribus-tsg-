import { Router } from "express";
import { z } from "zod";
import { pool } from "../config/database.js";
import { authenticate, requirePermission } from "../middleware/authenticate.js";

const router = Router();
const statusSchema = z.object({
  status: z.enum(["new", "in_review", "resolved"]),
});

router.use(authenticate);

router.get("/", requirePermission("enquiries.view"), async (_req, res) => {
  try {
    const [countResult, enquiryResult] = await Promise.all([
      pool.query<{ total: string }>("SELECT COUNT(*) AS total FROM enquiries"),
      pool.query(
        `SELECT id, name, email, phone, service, message, status, created_at, updated_at
         FROM enquiries
         ORDER BY created_at DESC
         LIMIT 100`
      ),
    ]);
    res.json({
      total: Number(countResult.rows[0].total),
      enquiries: enquiryResult.rows,
    });
  } catch (error) {
    console.error("Unable to load enquiries:", error);
    res.status(500).json({ message: "Unable to load enquiries." });
  }
});

router.patch(
  "/:id/status",
  requirePermission("enquiries.manage"),
  async (req, res) => {
    const id = z.string().uuid().safeParse(req.params.id);
    const parsed = statusSchema.safeParse(req.body);
    if (!id.success || !parsed.success) {
      res.status(400).json({ message: "Invalid enquiry or status." });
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
        `UPDATE enquiries
         SET status = $1, updated_at = NOW()
         WHERE id = $2
         RETURNING id, status, updated_at`,
        [parsed.data.status, id.data]
      );
      const enquiry = rows[0];

      if (!enquiry) {
        await client.query("ROLLBACK");
        res.status(404).json({ message: "Enquiry not found." });
        return;
      }

      await client.query(
        `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, ip_address)
         VALUES ($1, 'enquiry.status.updated', 'enquiry', $2, $3)`,
        [actorId, enquiry.id, req.ip || null]
      );
      await client.query("COMMIT");
      res.json({ enquiry });
    } catch (error) {
      await client.query("ROLLBACK");
      console.error("Unable to update enquiry:", error);
      res.status(500).json({ message: "Unable to update enquiry." });
    } finally {
      client.release();
    }
  }
);

export default router;
