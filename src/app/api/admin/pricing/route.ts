import { NextResponse } from "next/server";
import { db } from "@/db";
import { pricing } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { getPricing } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ pricing: await getPricing(false) });
}

export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const item = String(body.item ?? "").trim();
  if (!item) {
    return NextResponse.json({ error: "Item name is required." }, { status: 400 });
  }
  const [row] = await db
    .insert(pricing)
    .values({
      item,
      details: String(body.details ?? "").trim(),
      price: String(body.price ?? "").trim(),
      active: body.active === undefined ? true : Boolean(body.active),
      sortOrder: Number.isFinite(Number(body.sortOrder)) ? Number(body.sortOrder) : 0,
    })
    .returning();
  return NextResponse.json({ priceItem: row });
}
