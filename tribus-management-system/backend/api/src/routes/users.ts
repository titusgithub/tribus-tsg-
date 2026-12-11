import { randomBytes } from "node:crypto";
import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { pool } from "../config/database.js";
import { authenticate, requirePermission } from "../middleware/authenticate.js";

const router = Router();
const userIdSchema = z.string().uuid();
const roleIdsSchema = z.object({
  roleIds: z.array(z.string().uuid()).min(1).max(10)
    .refine((ids) => new Set(ids).size === ids.length, "Roles must be unique."),
});
const createUserSchema = z.object({
  fullName: z.string().trim().min(1).max(150),
  email: z.string().trim().email().max(255),
  roleIds: roleIdsSchema.shape.roleIds,
});
const statusSchema = z.object({
  status: z.enum(["invited", "active", "suspended"]),
});

function isUniqueViolation(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "23505";
}

router.use(authenticate);

router.get("/roles", requirePermission("roles.view"), async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT r.id, r.name, r.code, r.description,
              COALESCE(
                array_agg(DISTINCT p.code) FILTER (WHERE p.code IS NOT NULL),
                ARRAY[]::varchar[]
              ) AS permissions
       FROM roles r
       LEFT JOIN role_permissions rp ON rp.role_id = r.id
       LEFT JOIN permissions p ON p.id = rp.permission_id
       GROUP BY r.id
       ORDER BY r.name`
    );
    res.json({ roles: rows });
  } catch (error) {
    console.error("Unable to load roles:", error);
    res.status(500).json({ message: "Unable to load roles." });
  }
});

router.get("/", requirePermission("users.view"), async (_req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT u.id, u.full_name, u.email, u.status, u.must_change_password, u.created_at,
              COALESCE(
                jsonb_agg(DISTINCT jsonb_build_object('id', r.id, 'name', r.name, 'code', r.code))
                  FILTER (WHERE r.id IS NOT NULL),
                '[]'::jsonb
              ) AS roles
       FROM users u
       LEFT JOIN user_roles ur ON ur.user_id = u.id
       LEFT JOIN roles r ON r.id = ur.role_id
       GROUP BY u.id
       ORDER BY u.created_at DESC`
    );
    res.json({ users: rows });
  } catch (error) {
    console.error("Unable to load users:", error);
    res.status(500).json({ message: "Unable to load users." });
  }
});

router.post("/", requirePermission("users.manage"), async (req, res) => {
  const parsed = createUserSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: "Provide a valid name, email address, and at least one role." });
    return;
  }

  const actor = req.user;
  if (!actor) {
    res.status(401).json({ message: "Authentication required." });
    return;
  }

  const client = await pool.connect();
  let transactionStarted = false;
  try {
    await client.query("BEGIN");
    transactionStarted = true;
    const roleResult = await client.query<{ id: string; code: string }>(
      "SELECT id, code FROM roles WHERE id = ANY($1::uuid[])",
      [parsed.data.roleIds]
    );
    if (roleResult.rows.length !== parsed.data.roleIds.length) {
      await client.query("ROLLBACK");
      transactionStarted = false;
      res.status(400).json({ message: "One or more selected roles do not exist." });
      return;
    }

    const roleCodes = roleResult.rows.map((role) => role.code);
    if (roleCodes.includes("SUPER_ADMIN") && !actor.permissions.includes("roles.manage")) {
      await client.query("ROLLBACK");
      transactionStarted = false;
      res.status(403).json({ message: "You cannot assign the Super Admin role." });
      return;
    }

    const temporaryPassword = randomBytes(24).toString("base64url");
    const passwordHash = await bcrypt.hash(temporaryPassword, 12);
    const { rows } = await client.query<{ id: string; full_name: string; email: string }>(
      `INSERT INTO users (full_name, email, password_hash, status, must_change_password)
       VALUES ($1, $2, $3, 'active', TRUE)
       RETURNING id, full_name, email`,
      [parsed.data.fullName, parsed.data.email.toLowerCase(), passwordHash]
    );
    const user = rows[0];
    await client.query(
      `INSERT INTO user_roles (user_id, role_id)
       SELECT $1, selected.role_id FROM unnest($2::uuid[]) AS selected(role_id)`,
      [user.id, parsed.data.roleIds]
    );
    await client.query(
      `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, ip_address, metadata)
       VALUES ($1, 'user.created', 'user', $2, $3, $4::jsonb)`,
      [actor.id, user.id, req.ip || null, JSON.stringify({ roleCodes })]
    );
    await client.query("COMMIT");
    transactionStarted = false;
    res.status(201).json({
      user: { ...user, status: "active", roles: roleResult.rows.map((role) => role.code) },
      temporaryPassword,
    });
  } catch (error) {
    if (transactionStarted) await client.query("ROLLBACK");
    if (isUniqueViolation(error)) {
      res.status(409).json({ message: "A user with that email address already exists." });
      return;
    }
    console.error("Unable to create user:", error);
    res.status(500).json({ message: "Unable to create user." });
  } finally {
    client.release();
  }
});

router.patch("/:id/roles", requirePermission("users.manage"), async (req, res) => {
  const id = userIdSchema.safeParse(req.params.id);
  const parsed = roleIdsSchema.safeParse(req.body);
  if (!id.success || !parsed.success) {
    res.status(400).json({ message: "Select at least one valid role." });
    return;
  }

  const actor = req.user;
  if (!actor) {
    res.status(401).json({ message: "Authentication required." });
    return;
  }

  const client = await pool.connect();
  let transactionStarted = false;
  try {
    await client.query("BEGIN");
    transactionStarted = true;
    const targetResult = await client.query<{ id: string; roles: string[] }>(
      `SELECT u.id, COALESCE(array_agg(r.code) FILTER (WHERE r.code IS NOT NULL), ARRAY[]::varchar[]) AS roles
       FROM users u
       LEFT JOIN user_roles ur ON ur.user_id = u.id
       LEFT JOIN roles r ON r.id = ur.role_id
       WHERE u.id = $1
       GROUP BY u.id`,
      [id.data]
    );
    const target = targetResult.rows[0];
    if (!target) {
      await client.query("ROLLBACK");
      transactionStarted = false;
      res.status(404).json({ message: "User not found." });
      return;
    }

    const roleResult = await client.query<{ id: string; code: string }>(
      "SELECT id, code FROM roles WHERE id = ANY($1::uuid[])",
      [parsed.data.roleIds]
    );
    if (roleResult.rows.length !== parsed.data.roleIds.length) {
      await client.query("ROLLBACK");
      transactionStarted = false;
      res.status(400).json({ message: "One or more selected roles do not exist." });
      return;
    }

    const roleCodes = roleResult.rows.map((role) => role.code);
    if (roleCodes.includes("SUPER_ADMIN") && !actor.permissions.includes("roles.manage")) {
      await client.query("ROLLBACK");
      transactionStarted = false;
      res.status(403).json({ message: "You cannot assign the Super Admin role." });
      return;
    }
    if (target.id === actor.id && target.roles.includes("SUPER_ADMIN") && !roleCodes.includes("SUPER_ADMIN")) {
      await client.query("ROLLBACK");
      transactionStarted = false;
      res.status(409).json({ message: "You cannot remove your own Super Admin access." });
      return;
    }

    await client.query("DELETE FROM user_roles WHERE user_id = $1", [target.id]);
    await client.query(
      `INSERT INTO user_roles (user_id, role_id)
       SELECT $1, selected.role_id FROM unnest($2::uuid[]) AS selected(role_id)`,
      [target.id, parsed.data.roleIds]
    );
    await client.query(
      `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, ip_address, metadata)
       VALUES ($1, 'user.roles.updated', 'user', $2, $3, $4::jsonb)`,
      [actor.id, target.id, req.ip || null, JSON.stringify({ roleCodes })]
    );
    await client.query("COMMIT");
    transactionStarted = false;
    res.json({ message: "User access updated." });
  } catch (error) {
    if (transactionStarted) await client.query("ROLLBACK");
    console.error("Unable to update user access:", error);
    res.status(500).json({ message: "Unable to update user access." });
  } finally {
    client.release();
  }
});

router.patch("/:id/status", requirePermission("users.manage"), async (req, res) => {
  const id = userIdSchema.safeParse(req.params.id);
  const parsed = statusSchema.safeParse(req.body);
  if (!id.success || !parsed.success) {
    res.status(400).json({ message: "Choose a valid account status." });
    return;
  }

  const actor = req.user;
  if (!actor) {
    res.status(401).json({ message: "Authentication required." });
    return;
  }
  if (id.data === actor.id && parsed.data.status === "suspended") {
    res.status(409).json({ message: "You cannot suspend your own account." });
    return;
  }

  const client = await pool.connect();
  let transactionStarted = false;
  try {
    await client.query("BEGIN");
    transactionStarted = true;
    const targetResult = await client.query<{ id: string; status: string; roles: string[] }>(
      `SELECT u.id, u.status,
              COALESCE(array_agg(r.code) FILTER (WHERE r.code IS NOT NULL), ARRAY[]::varchar[]) AS roles
       FROM users u
       LEFT JOIN user_roles ur ON ur.user_id = u.id
       LEFT JOIN roles r ON r.id = ur.role_id
       WHERE u.id = $1
       GROUP BY u.id`,
      [id.data]
    );
    const target = targetResult.rows[0];
    if (!target) {
      await client.query("ROLLBACK");
      transactionStarted = false;
      res.status(404).json({ message: "User not found." });
      return;
    }

    if (
      parsed.data.status === "suspended" &&
      target.status === "active" &&
      target.roles.includes("SUPER_ADMIN")
    ) {
      const { rows } = await client.query<{ total: string }>(
        `SELECT COUNT(*) AS total
         FROM users u
         JOIN user_roles ur ON ur.user_id = u.id
         JOIN roles r ON r.id = ur.role_id
         WHERE u.status = 'active' AND r.code = 'SUPER_ADMIN'`
      );
      if (Number(rows[0].total) <= 1) {
        await client.query("ROLLBACK");
        transactionStarted = false;
        res.status(409).json({ message: "The last active Super Admin cannot be suspended." });
        return;
      }
    }

    await client.query(
      "UPDATE users SET status = $1, updated_at = NOW() WHERE id = $2",
      [parsed.data.status, target.id]
    );
    await client.query(
      `INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, ip_address, metadata)
       VALUES ($1, 'user.status.updated', 'user', $2, $3, $4::jsonb)`,
      [actor.id, target.id, req.ip || null, JSON.stringify({ status: parsed.data.status })]
    );
    await client.query("COMMIT");
    transactionStarted = false;
    res.json({ message: "User status updated." });
  } catch (error) {
    if (transactionStarted) await client.query("ROLLBACK");
    console.error("Unable to update user status:", error);
    res.status(500).json({ message: "Unable to update user status." });
  } finally {
    client.release();
  }
});

export default router;
