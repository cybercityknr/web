import { NextResponse } from "next/server";
import { getNotices, getPricing, getServices, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const [settings, serviceList, noticeList, priceList] = await Promise.all([
    getSettings(),
    getServices(true),
    getNotices(true),
    getPricing(true),
  ]);
  return NextResponse.json({
    settings,
    services: serviceList,
    notices: noticeList,
    pricing: priceList,
  });
}
