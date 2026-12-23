import { NextResponse } from "next/server";
import { db, hasDatabase } from "@/db";
import { ensureTables } from "@/db/ensure";
import { enquiries } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!hasDatabase) {
    return NextResponse.json(
      {
        error:
          "Online requests are not switched on yet. Please tap WhatsApp or call 9061115503 — we will help you right away.",
      },
      { status: 503 },
    );
  }
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const service = String(body.service ?? "General").trim();
    const message = String(body.message ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone number." },
        { status: 400 },
      );
    }

    await ensureTables();
    const [row] = await db
      .insert(enquiries)
      .values({ name, phone, service, message })
      .returning();
    return NextResponse.json({ ok: true, id: row.id });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please call us instead." },
      { status: 500 },
    );
  }
}
