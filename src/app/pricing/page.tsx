import type { Metadata } from "next";
import { Info, MessageCircle, Tags } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import PrintButton from "./PrintButton";
import { getPricing, getSettings } from "@/lib/data";
import { whatsappLink } from "@/lib/data-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Price List",
  description:
    "Cyber City price list — A3/A4 colour laser printing, xerox, scanning, Aadhaar PVC cards, passport photos and online form filling charges in Kannur.",
};

export default async function PricingPage() {
  const [settings, items] = await Promise.all([getSettings(), getPricing(true)]);

  return (
    <SiteShell>
      <PageHeader
        icon={Tags}
        title="Price List"
        subtitle="Clear, upfront charges. Government fees (where applicable) are extra and paid at actuals with an official receipt."
      >
        <PrintButton />
      </PageHeader>

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 print:shadow-none">
        <div className="grid grid-cols-[1fr_auto] gap-4 bg-brand px-4 py-3 text-[11px] font-extrabold tracking-wider text-blue-100 uppercase sm:px-5">
          <span>Item</span>
          <span>Price</span>
        </div>
        {items.map((p, i) => (
          <div
            key={p.id}
            className={`grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-3.5 sm:px-5 ${
              i % 2 ? "bg-slate-50/70" : "bg-white"
            }`}
          >
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-ink">{p.item}</p>
              {p.details && <p className="mt-0.5 text-[13px] text-slate-500">{p.details}</p>}
            </div>
            <p className="font-display text-lg font-extrabold whitespace-nowrap text-brand">{p.price}</p>
          </div>
        ))}
        {items.length === 0 && (
          <p className="p-8 text-center text-sm text-slate-500">Prices will appear here soon.</p>
        )}
      </div>

      <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-slate-500">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        Prices are indicative and may change for bulk orders or special paper. Confirm the final amount at the counter.
      </p>

      <div className="no-print mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl bg-brand p-5 text-white sm:flex-row sm:items-center sm:p-6">
        <div>
          <p className="font-display text-lg font-extrabold">Need a quote for bulk printing?</p>
          <p className="text-[13.5px] text-blue-100">Send your file on WhatsApp and we will reply with the exact price.</p>
        </div>
        <a
          href={whatsappLink(settings, "Hello Cyber City, please share a price quote for: ")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1faa59] px-5 py-3 text-[15px] font-extrabold text-white transition hover:bg-[#188a49]"
        >
          <MessageCircle className="h-4.5 w-4.5" /> Ask on WhatsApp
        </a>
      </div>
    </SiteShell>
  );
}
