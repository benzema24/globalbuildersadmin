import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { config } from 'dotenv';
import { Pool } from 'pg';

config({ path: join(process.cwd(), '.env.local') });
config({ path: join(process.cwd(), '.env') });

const connectionString =
  process.env.MIGRATION_DATABASE_URL ?? process.env.DATABASE_URL;
if (!connectionString) throw new Error('Set MIGRATION_DATABASE_URL or DATABASE_URL.');

const pool = new Pool({
  connectionString,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
  max: 1,
});

async function migrate() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS "gb_schema_migrations" (
        "name" varchar PRIMARY KEY,
        "checksum" varchar NOT NULL,
        "applied_at" timestamptz NOT NULL DEFAULT now()
      )
    `);
    const directory = join(process.cwd(), 'db', 'migrations');
    const files = (await readdir(directory))
      .filter((file) => file.endsWith('.sql'))
      .sort();
    for (const file of files) {
      const source = await readFile(join(directory, file), 'utf8');
      const checksum = createHash('sha256').update(source).digest('hex');
      const existing = await client.query<{
        checksum: string;
      }>('SELECT "checksum" FROM "gb_schema_migrations" WHERE "name" = $1', [
        file,
      ]);
      if (existing.rows[0]) {
        if (existing.rows[0].checksum !== checksum) {
          throw new Error(`Applied migration ${file} has been modified.`);
        }
        console.log(`Already applied: ${file}`);
        continue;
      }
      await client.query('BEGIN');
      try {
        await client.query(source);
        await client.query(
          'INSERT INTO "gb_schema_migrations" ("name", "checksum") VALUES ($1, $2)',
          [file, checksum],
        );
        await client.query('COMMIT');
        console.log(`Applied: ${file}`);
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      }
    }
  } finally {
    client.release();
  }
}

migrate()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
