import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ settings: await getSettings() });
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const clean = (v: unknown) => String(v ?? "").trim();
  await getSettings(); // ensures row exists
  const [row] = await db
    .update(siteSettings)
    .set({
      businessName: clean(body.businessName) || "Cyber City",
      tagline: clean(body.tagline),
      heroTitle: clean(body.heroTitle),
      heroSubtitle: clean(body.heroSubtitle),
      aboutText: clean(body.aboutText),
      phone: clean(body.phone),
      whatsapp: clean(body.whatsapp),
      email: clean(body.email),
      address: clean(body.address),
      mapQuery: clean(body.mapQuery),
      openTime: clean(body.openTime) || "09:00",
      closeTime: clean(body.closeTime) || "21:00",
      workingDays: clean(body.workingDays),
      holidayNote: clean(body.holidayNote),
      announcement: clean(body.announcement),
      updatedAt: new Date(),
    })
    .where(eq(siteSettings.id, 1))
    .returning();
  return NextResponse.json({ settings: row });
}
