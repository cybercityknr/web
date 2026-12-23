import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Navigation,
  Phone,
  Printer,
  Search,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import OpenBadge from "@/components/OpenBadge";
import { getNotices, getPricing, getServices, getSettings } from "@/lib/data";
import { formatTime, telLink, whatsappLink } from "@/lib/data-client";
import { getServiceIcon } from "@/lib/icons";
import { categoryInfo, TILE_TONES } from "@/lib/categories";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, services, notices, pricing] = await Promise.all([
    getSettings(),
    getServices(true),
    getNotices(true),
    getPricing(true),
  ]);

  const quick = services
    .filter((s) => s.popular)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 18);
  const categories = [...new Set(services.map((s) => s.category))];
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    settings.mapQuery || settings.address,
  )}`;
  const wa = whatsappLink(settings, `Hello ${settings.businessName}, I have an enquiry.`);

  return (
    <SiteShell>
      {/* ================= WELCOME CARD ================= */}
      <section className="overflow-hidden rounded-3xl bg-brand text-white shadow-xl shadow-brand/20">
        <div className="relative p-5 sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-sky/35 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-accent/30 blur-3xl"
          />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
            <div className="w-fit shrink-0 rounded-2xl bg-white p-3 shadow-lg">
              <Image
                src="/images/cyber-city-logo.svg"
                alt={`${settings.businessName} logo`}
                width={140}
                height={76}
                priority
                className="h-[76px] w-[140px] object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold tracking-[0.18em] text-sky uppercase">
                Welcome to {settings.businessName} · {settings.tagline}
              </p>
              <h1 className="mt-1.5 font-display text-2xl leading-tight font-extrabold sm:text-[32px]">
                {settings.heroTitle}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100/90 sm:text-[15px]">
                {settings.heroSubtitle}
              </p>
            </div>
          </div>

          <div className="relative mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
            <a
              href={telLink(settings)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[15px] font-extrabold text-white shadow-lg shadow-black/25 transition hover:bg-red-700"
            >
              <Phone className="h-4.5 w-4.5" /> Call Now
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1faa59] px-5 py-3.5 text-[15px] font-extrabold text-white transition hover:bg-[#188a49]"
            >
              <MessageCircle className="h-4.5 w-4.5" /> WhatsApp
            </a>
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-5 py-3.5 text-[15px] font-extrabold text-white ring-1 ring-white/25 transition hover:bg-white/20 sm:col-span-1"
            >
              <Navigation className="h-4.5 w-4.5" /> Directions
            </a>
          </div>
        </div>
        <div className="relative flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 bg-black/20 px-5 py-3 text-[13px] sm:px-8">
          <OpenBadge openTime={settings.openTime} closeTime={settings.closeTime} variant="dark" />
          <span className="inline-flex items-center gap-1.5 text-blue-100">
            <Clock className="h-3.5 w-3.5" />
            {settings.workingDays}, {formatTime(settings.openTime)} – {formatTime(settings.closeTime)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-blue-100">
            <MapPin className="h-3.5 w-3.5" /> {settings.address}
          </span>
        </div>
      </section>

      {/* ================= SEARCH ================= */}
      <form action="/services" className="relative mt-5">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          name="q"
          type="search"
          placeholder="What do you need? Try “PAN”, “Passport”, “Land Tax”…"
          aria-label="Search services"
          className="h-14 w-full rounded-2xl border border-slate-200 bg-white pr-28 pl-12 text-[15px] shadow-sm transition outline-none placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/10"
        />
        <button
          type="submit"
          className="absolute top-1/2 right-2 -translate-y-1/2 rounded-xl bg-brand px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-brand-light"
        >
          Search
        </button>
      </form>

      {settings.announcement && (
        <p className="mt-4 flex items-start gap-3 rounded-2xl bg-amber-50 px-4 py-3 text-[13.5px] leading-relaxed font-semibold text-amber-900 ring-1 ring-amber-200">
          <Megaphone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600" />
          {settings.announcement}
        </p>
      )}

      {/* ================= QUICK ACCESS ================= */}
      <section className="mt-8" aria-labelledby="quick-title">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 id="quick-title" className="font-display text-xl font-extrabold text-ink sm:text-2xl">
              Quick Access
            </h2>
            <p className="text-[13px] text-slate-500">Tap a service to see price & documents to bring</p>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-extrabold text-brand hover:underline"
          >
            All {services.length} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
          {quick.map((s, i) => {
            const Icon = getServiceIcon(s.icon);
            return (
              <Link
                key={s.id}
                href={`/services/${s.id}`}
                className="group flex flex-col items-center gap-2 rounded-2xl bg-white px-2 py-3.5 text-center shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-brand/40 active:scale-[0.98]"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${TILE_TONES[i % TILE_TONES.length]}`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <span className="line-clamp-2 min-h-[2.4em] text-[12.5px] leading-tight font-bold text-ink">
                  {s.title}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= PRINTING BAND ================= */}
      <section className="relative mt-8 overflow-hidden rounded-3xl bg-linear-to-br from-brand-dark via-brand to-brand-light p-5 text-white shadow-lg shadow-brand/20 sm:p-8">
        <Printer
          aria-hidden
          className="pointer-events-none absolute -right-4 -bottom-6 h-44 w-44 text-white/[0.07]"
        />
        <p className="relative text-xs font-extrabold tracking-[0.18em] text-sky uppercase">
          Printing & Copy
        </p>
        <h2 className="relative mt-1 font-display text-2xl leading-tight font-black sm:text-4xl">
          A3/A4 <span className="text-[#ff6b6b]">COLOUR</span>
          <br className="sm:hidden" /> DIGITAL LASER PRINTING
        </h2>
        <div className="relative mt-4 flex flex-wrap gap-2">
          {pricing.slice(0, 4).map((p) => (
            <span
              key={p.id}
              className="rounded-full bg-white/12 px-3.5 py-1.5 text-[13px] font-bold ring-1 ring-white/20"
            >
              {p.item} <span className="text-sky">{p.price}</span>
            </span>
          ))}
        </div>
        <div className="relative mt-5 flex flex-wrap gap-2.5">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-brand transition hover:bg-blue-50"
          >
            Full price list <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={whatsappLink(settings, "Hello Cyber City, I have a file to print. Please share the price.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1faa59] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#188a49]"
          >
            <MessageCircle className="h-4 w-4" /> Send file on WhatsApp
          </a>
        </div>
      </section>

      {/* ================= BROWSE BY CATEGORY ================= */}
      <section className="mt-8" aria-labelledby="cat-title">
        <h2 id="cat-title" className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
          Browse by type
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {categories.map((c, i) => {
            const info = categoryInfo(c);
            const Icon = getServiceIcon(info.icon);
            const count = services.filter((s) => s.category === c).length;
            return (
              <Link
                key={c}
                href={`/services?cat=${encodeURIComponent(c)}`}
                className="group flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md hover:ring-brand/40"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${TILE_TONES[i % TILE_TONES.length]}`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[15px] font-extrabold text-ink">
                    {c} <span className="text-slate-400">· {count}</span>
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">{info.blurb}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= NOTICES + HOW IT WORKS ================= */}
      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <section className="lg:col-span-3" aria-labelledby="notice-title">
          <div className="mb-3 flex items-end justify-between">
            <h2 id="notice-title" className="flex items-center gap-2 font-display text-xl font-extrabold text-ink sm:text-2xl">
              <Bell className="h-5 w-5 text-accent" /> Notice Board
            </h2>
            <Link href="/notices" className="inline-flex items-center gap-1 text-sm font-extrabold text-brand hover:underline">
              All notices <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            {notices.slice(0, 3).map((n) => (
              <div key={n.id} className="flex gap-3 p-4">
                <span className="mt-0.5 h-fit shrink-0 rounded-md bg-accent px-2 py-1 text-[10px] font-black tracking-wider text-white uppercase">
                  {n.badge}
                </span>
                <div className="min-w-0">
                  <p className="text-[14.5px] leading-snug font-bold text-ink">{n.title}</p>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-500">{n.body}</p>
                </div>
              </div>
            ))}
            {notices.length === 0 && (
              <p className="p-5 text-sm text-slate-500">No notices right now.</p>
            )}
          </div>
        </section>

        <section className="lg:col-span-2" aria-labelledby="how-title">
          <h2 id="how-title" className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
            How it works
          </h2>
          <ol className="space-y-2.5">
            {[
              ["Pick a service", "Check the price and the documents to bring."],
              ["Visit or WhatsApp", "Walk in, or send your documents on WhatsApp."],
              ["We fill & verify", "You see a preview before we submit anything."],
            ].map(([t, d], i) => (
              <li key={t} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 shadow-sm ring-1 ring-slate-200">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-black text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-[14.5px] font-bold text-ink">{t}</span>
                  <span className="block text-[13px] text-slate-500">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* ================= VISIT US ================= */}
      <section className="mt-8 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="space-y-2.5 text-[14.5px] text-slate-600">
            <h2 className="font-display text-xl font-extrabold text-ink">Visit us</h2>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" /> {settings.address}
            </p>
            <p className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" />
              <span>
                {settings.workingDays}: {formatTime(settings.openTime)} – {formatTime(settings.closeTime)}
                {settings.holidayNote && <span className="block text-[13px] text-slate-500">{settings.holidayNote}</span>}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4.5 w-4.5 shrink-0 text-accent" /> {settings.email}
            </p>
            <p className="flex items-center gap-2.5 text-[13px] text-slate-500">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> Receipt given for every payment
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[15px] font-extrabold text-white transition hover:bg-brand-light"
            >
              Contact & map <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-50 px-6 py-3.5 text-[15px] font-extrabold text-brand ring-1 ring-blue-100 transition hover:bg-blue-100"
            >
              <Navigation className="h-4 w-4" /> Get directions
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
