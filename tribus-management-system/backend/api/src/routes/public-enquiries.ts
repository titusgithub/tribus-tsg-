import { Router } from "express";
import { z } from "zod";
import { pool } from "../config/database.js";
import { publicSubmissionRateLimit } from "../middleware/public-rate-limit.js";

const router = Router();
const enquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().default(""),
  service: z.string().trim().min(1).max(150),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(200).optional().default(""),
});

router.post("/", publicSubmissionRateLimit, async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Please check the enquiry details and try again." });
    return;
  }

  if (parsed.data.website) {
    res.status(202).json({ message: "Enquiry received." });
    return;
  }

  try {
    const { name, email, phone, service, message } = parsed.data;
    await pool.query(
      `INSERT INTO enquiries (name, email, phone, service, message, source_ip, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        name,
        email.toLowerCase(),
        phone || null,
        service,
        message,
        req.ip || null,
        req.get("user-agent") || null,
      ]
    );
    res.status(201).json({ message: "Enquiry received." });
  } catch (error) {
    console.error("Unable to save public enquiry:", error);
    res.status(500).json({ message: "Unable to send your enquiry right now." });
  }
});

export default router;
