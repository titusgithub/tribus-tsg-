import express from "express";
import cors from "cors";
import helmet from "helmet";
import { pool } from "./config/database.js";
import authRouter from "./routes/auth.js";
import applicationsRouter from "./routes/applications.js";
import careersRouter from "./routes/careers.js";
import enquiriesRouter from "./routes/enquiries.js";
import healthRouter from "./routes/health.js";
import publicApplicationsRouter from "./routes/public-applications.js";
import publicCareersRouter from "./routes/public-careers.js";
import publicEnquiriesRouter from "./routes/public-enquiries.js";
import publicNewsRouter from "./routes/public-news.js";
import newsMediaRouter from "./routes/news-media.js";
import newsRouter from "./routes/news.js";
import usersRouter from "./routes/users.js";

const app = express();
const PORT = Number(process.env.API_PORT || 4000);
const HOST = process.env.API_HOST || "127.0.0.1";

app.use(helmet());

const allowedOrigins = (process.env.CORS_ORIGINS ||
  "http://localhost:5173,http://localhost:5174")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.set("trust proxy", Number(process.env.TRUST_PROXY_HOPS || 0));
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.json({
    name: "Tribus Management API",
    version: "1.0.0",
    status: "running",
  });
});

app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/public/enquiries", publicEnquiriesRouter);
app.use("/api/public/careers", publicCareersRouter);
app.use("/api/public/applications", publicApplicationsRouter);
app.use("/api/public/news", publicNewsRouter);
app.use("/api/news/media", newsMediaRouter);
app.use("/api/news", newsRouter);
app.use("/api/enquiries", enquiriesRouter);
app.use("/api/careers", careersRouter);
app.use("/api/applications", applicationsRouter);
app.use("/api/users", usersRouter);

async function startServer() {
  try {
    await pool.query("SELECT 1");

    app.listen(PORT, HOST, () => {
      console.log(`Tribus API running at http://localhost:${PORT}`);
      console.log("PostgreSQL connection established.");
    });
  } catch (error) {
    console.error("Failed to connect to PostgreSQL:", error);
    process.exit(1);
  }
}

startServer();
