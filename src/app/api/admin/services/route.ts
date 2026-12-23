import { NextResponse } from "next/server";
import { db } from "@/db";
import { services } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { getServices } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ services: await getServices(false) });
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
    .insert(services)
    .values({
      title,
      description: String(body.description ?? "").trim(),
      documents: String(body.documents ?? "").trim(),
      category: String(body.category ?? "Other Services").trim() || "Other Services",
      icon: String(body.icon ?? "FileText"),
      price: String(body.price ?? "").trim(),
      popular: Boolean(body.popular),
      active: body.active === undefined ? true : Boolean(body.active),
      sortOrder: Number.isFinite(Number(body.sortOrder)) ? Number(body.sortOrder) : 0,
    })
    .returning();
  return NextResponse.json({ service: row });
}
