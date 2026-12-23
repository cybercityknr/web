import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { notices } from "@/db/schema";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, ctx: Ctx) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await ctx.params;
  const body = await req.json();
  const patch: Record<string, unknown> = {};
  if (body.title !== undefined) patch.title = String(body.title).trim();
  if (body.body !== undefined) patch.body = String(body.body).trim();
  if (body.linkUrl !== undefined) patch.linkUrl = String(body.linkUrl).trim();
  if (body.badge !== undefined) patch.badge = String(body.badge).trim();
  if (body.pinned !== undefined) patch.pinned = Boolean(body.pinned);
  if (body.active !== undefined) patch.active = Boolean(body.active);

  const [row] = await db
    .update(notices)
    .set(patch)
    .where(eq(notices.id, Number(id)))
    .returning();
  if (!row) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ notice: row });
}

export async function DELETE(_req: Request, ctx: Ctx) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await ctx.params;
  await db.delete(notices).where(eq(notices.id, Number(id)));
  return NextResponse.json({ ok: true });
}
