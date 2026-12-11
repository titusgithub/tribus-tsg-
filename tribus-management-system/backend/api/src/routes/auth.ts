import { Router, type Response } from "express";
import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { pool } from "../config/database.js";
import { createAccessToken } from "../config/security.js";
import { authenticate } from "../middleware/authenticate.js";
import { loginRateLimit } from "../middleware/public-rate-limit.js";

const router = Router();
const refreshCookieName = "tribus_refresh";
const refreshSessionDurationMs = 7 * 24 * 60 * 60 * 1000;
const loginSchema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(1).max(200),
});

function hashRefreshToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function readRefreshToken(cookieHeader: string | undefined): string | null {
  const cookie = cookieHeader
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${refreshCookieName}=`));
  const token = cookie?.slice(refreshCookieName.length + 1);
  return token && /^[A-Za-z0-9_-]{43}$/.test(token) ? token : null;
}

function setRefreshCookie(res: Response, token: string): void {
  res.cookie(refreshCookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/api/auth",
    maxAge: refreshSessionDurationMs,
  });
}

function clearRefreshCookie(res: Response): void {
  res.clearCookie(refreshCookieName, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/api/auth",
  });
}

router.post("/login", loginRateLimit, async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Enter a valid email address and password." });
    return;
  }

  try {
    const { rows } = await pool.query<{
      id: string;
      full_name: string;
      email: string;
      password_hash: string;
      status: string;
      must_change_password: boolean;
      permissions: string[];
    }>(
      `SELECT u.id, u.full_name, u.email, u.password_hash, u.status, u.must_change_password,
              COALESCE(
                array_agg(DISTINCT p.code) FILTER (WHERE p.code IS NOT NULL),
                ARRAY[]::varchar[]
              ) AS permissions
       FROM users u
       LEFT JOIN user_roles ur ON ur.user_id = u.id
       LEFT JOIN role_permissions rp ON rp.role_id = ur.role_id
       LEFT JOIN permissions p ON p.id = rp.permission_id
       WHERE u.email = $1
       GROUP BY u.id`,
      [parsed.data.email.toLowerCase()]
    );
    const user = rows[0];

    if (
      !user ||
      user.status !== "active" ||
      !(await bcrypt.compare(parsed.data.password, user.password_hash))
    ) {
      res.status(401).json({ message: "Email or password is incorrect." });
      return;
    }

    await pool.query(
      "UPDATE users SET last_login_at = NOW(), failed_login_attempts = 0 WHERE id = $1",
      [user.id]
    );

    const refreshToken = randomBytes(32).toString("base64url");
    await pool.query("DELETE FROM auth_sessions WHERE expires_at <= NOW()");
    await pool.query(
      "INSERT INTO auth_sessions (token_hash, user_id, expires_at) VALUES ($1, $2, NOW() + INTERVAL '7 days')",
      [hashRefreshToken(refreshToken), user.id]
    );
    setRefreshCookie(res, refreshToken);

    res.json({
      accessToken: createAccessToken(user.id),
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        mustChangePassword: user.must_change_password,
        permissions: user.permissions,
      },
    });
  } catch (error) {
    console.error("Unable to sign in:", error);
    res.status(500).json({ message: "Unable to sign in right now." });
  }
});

router.post("/refresh", async (req, res) => {
  const refreshToken = readRefreshToken(req.get("cookie"));
  if (!refreshToken) {
    clearRefreshCookie(res);
    res.status(401).json({ message: "Your session has expired. Please sign in again." });
    return;
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const sessionResult = await client.query<{ token_hash: string }>(
      `SELECT token_hash
       FROM auth_sessions
       WHERE token_hash = $1 AND expires_at > NOW()`,
      [hashRefreshToken(refreshToken)]
    );
    if (!sessionResult.rows[0]) {
      await client.query("ROLLBACK");
      clearRefreshCookie(res);
      res.status(401).json({ message: "Your session has expired. Please sign in again." });
      return;
    }

    const userResult = await client.query<{
      id: string;
      full_name: string;
      email: string;
      status: string;
      must_change_password: boolean;
      permissions: string[];
    }>(
      `SELECT u.id, u.full_name, u.email, u.status, u.must_change_password,
              COALESCE(
                array_agg(DISTINCT p.code) FILTER (WHERE p.code IS NOT NULL),
                ARRAY[]::varchar[]
              ) AS permissions
       FROM auth_sessions s
       JOIN users u ON u.id = s.user_id
       LEFT JOIN user_roles ur ON ur.user_id = u.id
       LEFT JOIN role_permissions rp ON rp.role_id = ur.role_id
       LEFT JOIN permissions p ON p.id = rp.permission_id
       WHERE s.token_hash = $1
       GROUP BY u.id`,
      [sessionResult.rows[0].token_hash]
    );
    const user = userResult.rows[0];
    if (!user || user.status !== "active") {
      await client.query("DELETE FROM auth_sessions WHERE token_hash = $1", [
        sessionResult.rows[0].token_hash,
      ]);
      await client.query("COMMIT");
      clearRefreshCookie(res);
      res.status(401).json({ message: "Your account is unavailable. Please contact an administrator." });
      return;
    }

    await client.query("COMMIT");

    res.json({
      accessToken: createAccessToken(user.id),
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        mustChangePassword: user.must_change_password,
        permissions: user.permissions,
      },
    });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Unable to refresh session:", error);
    res.status(500).json({ message: "Unable to renew your session right now." });
  } finally {
    client.release();
  }
});

router.post("/logout", async (req, res) => {
  const refreshToken = readRefreshToken(req.get("cookie"));
  if (refreshToken) {
    try {
      await pool.query("DELETE FROM auth_sessions WHERE token_hash = $1", [
        hashRefreshToken(refreshToken),
      ]);
    } catch (error) {
      console.error("Unable to end session:", error);
      res.status(500).json({ message: "Unable to end the session right now." });
      return;
    }
  }

  clearRefreshCookie(res);
  res.json({ message: "Signed out." });
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(200),
  newPassword: z.string().min(12).max(200),
});

router.post("/change-password", authenticate, async (req, res) => {
  const parsed = changePasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "The new password must be at least 12 characters." });
    return;
  }

  const userId = req.user?.id;
  if (!userId) {
    res.status(401).json({ message: "Authentication required." });
    return;
  }

  try {
    const { rows } = await pool.query<{ password_hash: string }>(
      "SELECT password_hash FROM users WHERE id = $1 AND status = 'active'",
      [userId]
    );
    const user = rows[0];
    if (!user || !(await bcrypt.compare(parsed.data.currentPassword, user.password_hash))) {
      res.status(400).json({ message: "Current password is incorrect." });
      return;
    }

    if (parsed.data.currentPassword === parsed.data.newPassword) {
      res.status(400).json({ message: "Choose a new password different from the current one." });
      return;
    }

    const passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await pool.query(
      `UPDATE users
       SET password_hash = $1, must_change_password = FALSE, updated_at = NOW()
       WHERE id = $2`,
      [passwordHash, userId]
    );
    const currentRefreshToken = readRefreshToken(req.get("cookie"));
    if (currentRefreshToken) {
      await pool.query(
        "DELETE FROM auth_sessions WHERE user_id = $1 AND token_hash <> $2",
        [userId, hashRefreshToken(currentRefreshToken)]
      );
    } else {
      await pool.query("DELETE FROM auth_sessions WHERE user_id = $1", [userId]);
    }
    res.json({ message: "Password updated." });
  } catch (error) {
    console.error("Unable to change password:", error);
    res.status(500).json({ message: "Unable to update password right now." });
  }
});

export default router;
