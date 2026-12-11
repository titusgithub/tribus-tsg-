import bcrypt from "bcryptjs";
import { pool } from "../config/database.js";

async function createAdmin() {
  const fullName = process.env.ADMIN_FULL_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!fullName || !email || !password || password.length < 12) {
    throw new Error(
      "Set ADMIN_FULL_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD (at least 12 characters) in the management system .env file."
    );
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const passwordHash = await bcrypt.hash(password, 12);
    const { rows } = await client.query<{ id: string }>(
      `INSERT INTO users (full_name, email, password_hash, status, must_change_password)
       VALUES ($1, $2, $3, 'active', FALSE)
       RETURNING id`,
      [fullName, email, passwordHash]
    );
    const userId = rows[0].id;
    const roleResult = await client.query(
      `INSERT INTO user_roles (user_id, role_id)
       SELECT $1, id FROM roles WHERE code = 'SUPER_ADMIN'`,
      [userId]
    );

    if (roleResult.rowCount !== 1) {
      throw new Error("SUPER_ADMIN role is missing; apply the database migrations first.");
    }

    await client.query("COMMIT");
    console.log(`Created management administrator ${email}.`);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

createAdmin()
  .catch((error: unknown) => {
    console.error("Unable to create administrator:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
