import { NextResponse } from "next/server";
import { db } from "@/db";
import { notices } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { getNotices } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ notices: await getNotices(false) });
}

export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const title = String(body.title ?? "").trim();
  if (!title) {
    return NextResponse.json({ error: "Title is required." }, { status: 400 });
  }
  const [row] = await db
    .insert(notices)
    .values({
      title,
      body: String(body.body ?? "").trim(),
      linkUrl: String(body.linkUrl ?? "").trim(),
      badge: String(body.badge ?? "Info").trim() || "Info",
      pinned: Boolean(body.pinned),
      active: body.active === undefined ? true : Boolean(body.active),
    })
    .returning();
  return NextResponse.json({ notice: row });
}
