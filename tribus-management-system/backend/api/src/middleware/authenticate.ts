import type { RequestHandler } from "express";
import { pool } from "../config/database.js";
import { verifyAccessToken } from "../config/security.js";

export const authenticate: RequestHandler = async (req, res, next) => {
  const authorization = req.get("authorization");
  const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];

  if (!token) {
    res.status(401).json({ message: "Authentication required." });
    return;
  }

  let userId: string;
  try {
    userId = verifyAccessToken(token);
  } catch {
    res.status(401).json({ message: "Invalid or expired access token." });
    return;
  }

  try {
    const { rows } = await pool.query<{
      id: string;
      full_name: string;
      email: string;
      status: string;
      must_change_password: boolean;
      permissions: string[];
    }>(
      `SELECT u.id, u.full_name, u.email, u.status, u.must_change_password,
              COALESCE(
                array_agg(DISTINCT p.code)
                  FILTER (WHERE p.code IS NOT NULL),
                ARRAY[]::varchar[]
              ) AS permissions
       FROM users u
       LEFT JOIN user_roles ur ON ur.user_id = u.id
       LEFT JOIN role_permissions rp ON rp.role_id = ur.role_id
       LEFT JOIN permissions p ON p.id = rp.permission_id
       WHERE u.id = $1
       GROUP BY u.id`,
      [userId]
    );
    const user = rows[0];

    if (!user || user.status !== "active") {
      res.status(401).json({ message: "User account is unavailable." });
      return;
    }

    req.user = {
      id: user.id,
      fullName: user.full_name,
      email: user.email,
      permissions: user.permissions,
      mustChangePassword: user.must_change_password,
    };
    next();
  } catch (error) {
    console.error("Unable to authenticate API request:", error);
    res.status(500).json({ message: "Unable to authenticate request." });
  }
};

export function requirePermission(permission: string): RequestHandler {
  return (req, res, next) => {
    if (req.user?.mustChangePassword) {
      res.status(403).json({ message: "Change your temporary password before continuing." });
      return;
    }

    if (!req.user?.permissions.includes(permission)) {
      res.status(403).json({ message: "Permission denied." });
      return;
    }

    next();
  };
}
