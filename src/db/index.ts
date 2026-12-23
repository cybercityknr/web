import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

/**
 * The database is OPTIONAL.
 *
 * - With DATABASE_URL set → live content + /admin online editing + enquiry inbox.
 * - Without it → the site still builds and runs, serving the built-in Cyber City
 *   content (see src/lib/data.ts). This lets you deploy in two clicks and add the
 *   database later.
 */
export const hasDatabase = Boolean(process.env.DATABASE_URL);

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    // A Pool never connects until the first query, so the placeholder below is
    // safe: when there is no DATABASE_URL we never run a query (hasDatabase guard).
    connectionString:
      process.env.DATABASE_URL ?? "postgresql://unused:unused@127.0.0.1:1/unused",
    // Fail fast so the public site can fall back to built-in content instead
    // of hanging when the database is unreachable.
    // 7s: enough for a free Neon database waking from sleep, still inside Vercel's 10s limit.
    connectionTimeoutMillis: 7000,
    idleTimeoutMillis: 30000,
  });

// Avoid unhandled 'error' events from idle clients crashing the server.
pool.on("error", (err) => {
  console.warn("Database pool error:", err.message);
});

if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = drizzle(pool);
