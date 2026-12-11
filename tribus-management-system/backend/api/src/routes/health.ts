import { Router } from "express";
import { pool } from "../config/database.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      success: true,
      message: "Tribus API is running",
      services: {
        api: "operational",
        database: "connected",
      },
      timestamp: new Date().toISOString(),
    });
  } catch {
    res.status(503).json({
      success: false,
      message: "Database connection unavailable",
      services: {
        api: "operational",
        database: "disconnected",
      },
    });
  }
});

export default router;
