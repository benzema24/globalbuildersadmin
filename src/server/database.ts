import 'server-only';
import { Pool, type QueryResultRow } from 'pg';

declare global {
  var globalBuildersPostgresPool: Pool | undefined;
}

function createPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is required for the Global Builders CMS.');
  }
  const sslEnabled = process.env.DB_SSL === 'true';
  return new Pool({
    connectionString,
    ssl: sslEnabled ? { rejectUnauthorized: false } : false,
    max: Number(process.env.DB_POOL_MAX ?? '5'),
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });
}

export function database() {
  if (!globalThis.globalBuildersPostgresPool) {
    globalThis.globalBuildersPostgresPool = createPool();
  }
  return globalThis.globalBuildersPostgresPool;
}

export async function sql<T extends QueryResultRow>(
  text: string,
  values: unknown[] = [],
) {
  return database().query<T>(text, values);
}

export function camelizeRow<T>(record: QueryResultRow): T {
  const normalized = Object.fromEntries(
    Object.entries(record).map(([key, value]) => [
      key.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase()),
      key === 'size' ? Number(value) : value,
    ]),
  );
  return normalized as T;
}
