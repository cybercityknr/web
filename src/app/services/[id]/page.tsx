import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Info,
  MessageCircle,
  Phone,
  Send,
  Store,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getService, getServices, getSettings } from "@/lib/data";
import { telLink, whatsappLink } from "@/lib/data-client";
import { getServiceIcon } from "@/lib/icons";
import { categoryInfo, TILE_TONES } from "@/lib/categories";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const s = await getService(Number(id));
  if (!s) return { title: "Service not found" };
  return {
    title: s.title,
    description: `${s.title} at Cyber City, Fort Road, Kannur. ${s.description}`,
  };
}

const FALLBACK_DOCS = [
  "Aadhaar card",
  "Passport-size photo",
  "Mobile number linked with Aadhaar",
  "Any certificate related to this service",
];

export default async function ServiceDetailPage({ params }: Params) {
  const { id } = await params;
  const [settings, service, all] = await Promise.all([
    getSettings(),
    getService(Number(id)),
    getServices(true),
  ]);
  if (!service) notFound();

  const Icon = getServiceIcon(service.icon);
  const categories = [...new Set(all.map((s) => s.category))];
  const tone = TILE_TONES[Math.max(0, categories.indexOf(service.category)) % TILE_TONES.length];
  const documents = service.documents
    .split("\n")
    .map((d) => d.trim())
    .filter(Boolean);
  const hasOwnDocs = documents.length > 0;
  const checklist = hasOwnDocs ? documents : FALLBACK_DOCS;
  const related = all.filter((s) => s.category === service.category && s.id !== service.id).slice(0, 4);
  const catInfo = categoryInfo(service.category);

  const waHref = whatsappLink(
    settings,
    `Hello Cyber City, I need help with: ${service.title}. Please tell me the documents and charges.`,
  );

  return (
    <SiteShell>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-slate-500">
        <Link href="/services" className="inline-flex items-center gap-1 text-brand hover:underline">
          <ChevronLeft className="h-4 w-4" /> All services
        </Link>
        <span className="text-slate-300">/</span>
        <Link href={`/services?cat=${encodeURIComponent(service.category)}`} className="hover:text-brand">
          {service.category}
        </Link>
      </nav>

      {/* Title card */}
      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-7">
        <div className="flex flex-wrap items-start gap-4">
          <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
            <Icon className="h-8 w-8" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold tracking-wider text-accent uppercase">{service.category}</p>
            <h1 className="mt-1 font-display text-2xl leading-tight font-extrabold text-ink sm:text-3xl">
              {service.title}
            </h1>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">{service.description}</p>
          </div>
          <div className="rounded-2xl bg-brand px-5 py-3 text-center text-white sm:text-right">
            <p className="text-[11px] font-bold tracking-wider text-blue-200 uppercase">Service charge</p>
            <p className="font-display text-xl font-extrabold">{service.price || "Ask us"}</p>
          </div>
        </div>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1faa59] px-5 py-3.5 text-[15px] font-extrabold text-white transition hover:bg-[#188a49]"
          >
            <MessageCircle className="h-4.5 w-4.5" /> WhatsApp about this
          </a>
          <a
            href={telLink(settings)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[15px] font-extrabold text-white transition hover:bg-red-700"
          >
            <Phone className="h-4.5 w-4.5" /> Call {settings.phone}
          </a>
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}#request`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-50 px-5 py-3.5 text-[15px] font-extrabold text-brand ring-1 ring-blue-100 transition hover:bg-blue-100"
          >
            <Send className="h-4.5 w-4.5" /> Request callback
          </Link>
        </div>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-5">
        {/* What to bring */}
        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6 lg:col-span-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
            <ClipboardCheck className="h-5 w-5 text-brand" /> What to bring
          </h2>
          <ul className="mt-4 space-y-2.5">
            {checklist.map((d) => (
              <li key={d} className="flex items-start gap-3 rounded-xl bg-slate-50 px-3.5 py-3 text-[14.5px] font-semibold text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-slate-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            {hasOwnDocs
              ? "Requirements can change for individual cases. Message us on WhatsApp if you are not sure."
              : "This is the usual list. We will confirm the exact documents when you call or message us."}
          </p>
        </section>

        {/* How it works + visit */}
        <section className="space-y-5 lg:col-span-2">
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
            <h2 className="font-display text-lg font-extrabold text-ink">How we do it</h2>
            <ol className="mt-4 space-y-3.5">
              {[
                ["Share your documents", "Bring them to the shop or send photos on WhatsApp."],
                ["We fill & verify", "You check a preview before we submit anything."],
                ["Collect your receipt", "Printout, receipt or download — same visit where possible."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-black text-white">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-bold text-ink">{t}</span>
                    <span className="block text-[13px] text-slate-500">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl bg-brand p-5 text-white sm:p-6">
            <p className="flex items-center gap-2 font-display text-base font-extrabold">
              <Store className="h-5 w-5 text-sky" /> Visit the shop
            </p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-blue-100">{settings.address}</p>
            <Link href="/contact" className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-sky hover:underline">
              Map & opening hours <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 font-display text-xl font-extrabold text-ink">
            More in {service.category}
          </h2>
          <p className="-mt-2 mb-3 text-[13px] text-slate-500">{catInfo.blurb}</p>
          <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            {related.map((s) => {
              const RIcon = getServiceIcon(s.icon);
              return (
                <Link
                  key={s.id}
                  href={`/services/${s.id}`}
                  className="group flex items-center gap-3.5 px-4 py-3.5 transition hover:bg-blue-50/60"
                >
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                    <RIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[15px] font-bold text-ink">{s.title}</span>
                  <span className="shrink-0 text-[13px] font-extrabold text-brand">{s.price}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-brand" />
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </SiteShell>
  );
}
