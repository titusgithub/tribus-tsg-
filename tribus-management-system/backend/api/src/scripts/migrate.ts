import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pool } from "../config/database.js";

async function migrate() {
  const migrationsDirectory = resolve(process.cwd(), "../../database/migrations");
  const migrations = (await readdir(migrationsDirectory))
    .filter((name) => /^\d+_.+\.sql$/.test(name))
    .sort();

  if (migrations.length === 0) {
    throw new Error(`No SQL migrations found in ${migrationsDirectory}.`);
  }

  for (const migration of migrations) {
    const sql = (await readFile(resolve(migrationsDirectory, migration), "utf8"))
      .replace(/^\uFEFF/, "");
    await pool.query(sql);
    console.log(`Applied ${migration}.`);
  }
}

migrate()
  .catch((error: unknown) => {
    console.error("Unable to apply database migrations:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
