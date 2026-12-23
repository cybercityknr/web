import { cache } from "react";
import { asc, desc, eq } from "drizzle-orm";
import { db, hasDatabase } from "@/db";
import { ensureTables } from "@/db/ensure";
import {
  enquiries,
  notices,
  pricing,
  services,
  siteSettings,
  type Enquiry,
  type Notice,
  type PriceItem,
  type Service,
  type SiteSettings,
} from "@/db/schema";
import {
  DEFAULT_SETTINGS,
  SEED_NOTICES,
  SEED_PRICING,
  SEED_SERVICES,
} from "@/lib/seed";

/* ------------------------------------------------------------------ */
/* Database set-up (tables + starter content)                          */
/* ------------------------------------------------------------------ */

let seedPromise: Promise<void> | null = null;

/**
 * Creates the tables (if missing) and inserts starter content the first time
 * the site meets an empty database. Every caller awaits the SAME promise, so
 * parallel requests never race each other; a failure is retried next request.
 */
export function ensureSeeded(): Promise<void> {
  if (!hasDatabase) return Promise.resolve();
  if (!seedPromise) {
    seedPromise = seedDatabase().catch((err) => {
      seedPromise = null;
      console.error(
        "Database setup failed (will retry):",
        err instanceof Error ? err.message : err,
      );
    });
  }
  return seedPromise;
}

async function seedDatabase(): Promise<void> {
  await ensureTables();

  const s = await db.select({ id: siteSettings.id }).from(siteSettings).limit(1);
  if (s.length === 0) await db.insert(siteSettings).values(DEFAULT_SETTINGS);

  const sv = await db.select({ id: services.id }).from(services).limit(1);
  if (sv.length === 0) await db.insert(services).values(SEED_SERVICES);

  const n = await db.select({ id: notices.id }).from(notices).limit(1);
  if (n.length === 0) await db.insert(notices).values(SEED_NOTICES);

  const p = await db.select({ id: pricing.id }).from(pricing).limit(1);
  if (p.length === 0) await db.insert(pricing).values(SEED_PRICING);
}

/* ------------------------------------------------------------------ */
/* Fallback — the site works with or without a database                */
/* ------------------------------------------------------------------ */

/**
 * `true` while a database is reachable. If no database is configured (or it is
 * unreachable) every reader below returns the built-in Cyber City content, so
 * hosting can be as simple as uploading the files.
 */
let databaseUp: boolean | null = null;

export function isDatabaseUp(): boolean {
  return databaseUp === true;
}

async function withFallback<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  // No database configured → serve built-in content straight away.
  if (!hasDatabase) {
    databaseUp = false;
    return fallback;
  }
  try {
    const result = await fn();
    databaseUp = true;
    return result;
  } catch (err) {
    if (databaseUp !== false) {
      console.warn(
        "Database unavailable — serving built-in content. Public site still works.",
        err instanceof Error ? err.message : err,
      );
    }
    databaseUp = false;
    return fallback;
  }
}

/** Wrap seed rows so they satisfy the full table types (id + timestamp). */
function seedRows<T extends { id: number }>(
  rows: readonly object[],
  prefix: number,
): T[] {
  return rows.map(
    (row, index) =>
      ({
        ...row,
        id: prefix * 1000 + index + 1,
        createdAt: new Date(0),
      }) as unknown as T,
  );
}

/* ------------------------------------------------------------------ */
/* Readers (React `cache` = one query per request, even if used twice) */
/* ------------------------------------------------------------------ */

export const getSettings = cache(async (): Promise<SiteSettings> => {
  await ensureSeeded();
  return withFallback(async () => {
    const rows = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.id, 1))
      .limit(1);
    return rows[0] ?? DEFAULT_SETTINGS;
  }, DEFAULT_SETTINGS);
});

export const getServices = cache(async (activeOnly: boolean = true): Promise<Service[]> => {
  await ensureSeeded();
  const fallback = seedRows<Service>(SEED_SERVICES, 1).filter((s) =>
    activeOnly ? s.active : true,
  );
  return withFallback(async () => {
    const rows = await db
      .select()
      .from(services)
      .orderBy(asc(services.category), asc(services.sortOrder), asc(services.id));
    return activeOnly ? rows.filter((s) => s.active) : rows;
  }, fallback);
});

export async function getService(id: number): Promise<Service | null> {
  const all = await getServices(true);
  return all.find((s) => s.id === id) ?? null;
}

export const getNotices = cache(async (activeOnly: boolean = true): Promise<Notice[]> => {
  await ensureSeeded();
  const fallback = seedRows<Notice>(SEED_NOTICES, 2).filter((n) =>
    activeOnly ? n.active : true,
  );
  return withFallback(async () => {
    const rows = await db
      .select()
      .from(notices)
      .orderBy(desc(notices.pinned), desc(notices.createdAt));
    return activeOnly ? rows.filter((n) => n.active) : rows;
  }, fallback);
});

export const getPricing = cache(async (activeOnly: boolean = true): Promise<PriceItem[]> => {
  await ensureSeeded();
  const fallback = seedRows<PriceItem>(SEED_PRICING, 3).filter((p) =>
    activeOnly ? p.active : true,
  );
  return withFallback(async () => {
    const rows = await db
      .select()
      .from(pricing)
      .orderBy(asc(pricing.sortOrder), asc(pricing.id));
    return activeOnly ? rows.filter((p) => p.active) : rows;
  }, fallback);
});

export async function getEnquiries(): Promise<Enquiry[]> {
  return withFallback(async () => {
    return db.select().from(enquiries).orderBy(desc(enquiries.createdAt));
  }, []);
}
