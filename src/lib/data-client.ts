import type { SiteSettings } from "@/db/schema";

/** Client-safe constants & formatting helpers (no database imports). */

export const SUGGESTED_CATEGORIES = [
  "Government & Exams",
  "Documents & ID Cards",
  "Printing, Scan & Studio",
  "Payments & Forms",
  "Other Services",
];

export function whatsappLink(
  settings: Pick<SiteSettings, "whatsapp" | "phone">,
  text?: string,
): string {
  const digits = (settings.whatsapp || settings.phone).replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function telLink(settings: Pick<SiteSettings, "phone">): string {
  return `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
}

/** "09:00" -> "9:00 AM" */
export function formatTime(t: string): string {
  const [hRaw, mRaw] = t.split(":");
  const h = parseInt(hRaw || "0", 10);
  const m = (mRaw || "00").padStart(2, "0");
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${m} ${suffix}`;
}
