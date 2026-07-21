import { Pool, type QueryResultRow } from "pg";

declare global {
  var __prontoPgPool: Pool | undefined;
}

function getDatabaseUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("Missing DATABASE_URL. Set it to a Postgres connection string.");
  }

  const parsedUrl = new URL(url);
  const sslMode = parsedUrl.searchParams.get("sslmode");
  if (sslMode === "prefer" || sslMode === "require" || sslMode === "verify-ca") {
    parsedUrl.searchParams.set("sslmode", "verify-full");
  }

  return parsedUrl.toString();
}

export function getPool() {
  if (!globalThis.__prontoPgPool) {
    globalThis.__prontoPgPool = new Pool({
      connectionString: getDatabaseUrl(),
      max: 10,
      idleTimeoutMillis: 30_000
    });
  }

  return globalThis.__prontoPgPool;
}

export async function query<T extends QueryResultRow>(text: string, values: unknown[] = []) {
  const pool = getPool();
  return pool.query<T>(text, values);
}

export async function closePool() {
  if (!globalThis.__prontoPgPool) return;

  await globalThis.__prontoPgPool.end();
  globalThis.__prontoPgPool = undefined;
}

export function isTransientDatabaseError(error: unknown) {
  const code = (error as { code?: string } | null)?.code;
  return (
    code === "ENOTFOUND" ||
    code === "ECONNRESET" ||
    code === "ETIMEDOUT" ||
    code === "EAI_AGAIN" ||
    code === "ECONNREFUSED"
  );
}

export function canUseDatabaseReadFallback(error: unknown) {
  const message = error instanceof Error ? error.message : String(error ?? "");

  return (
    isTransientDatabaseError(error) ||
    message.includes("Missing DATABASE_URL") ||
    message.includes("active time quota")
  );
}
