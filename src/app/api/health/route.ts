import { db, hasDatabase } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  // The database is optional: without DATABASE_URL the site serves built-in
  // content, which is a healthy state.
  if (!hasDatabase) {
    return Response.json({ ok: true, database: false });
  }
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, database: true });
  } catch {
    return Response.json({ ok: false, database: false }, { status: 500 });
  }
}
