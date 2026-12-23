"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronRight, MessageCircle, Search, X } from "lucide-react";
import { getServiceIcon } from "@/lib/icons";
import { categoryInfo, TILE_TONES } from "@/lib/categories";

export type ServiceItem = {
  id: number;
  title: string;
  description: string;
  documents: string;
  category: string;
  icon: string;
  price: string;
  popular: boolean;
};

/** Search + category filter + grouped list of every service. */
export default function ServiceBrowser({
  services,
  initialQuery,
  initialCategory,
  waHref,
}: {
  services: ServiceItem[];
  initialQuery: string;
  initialCategory: string;
  waHref: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);

  const categories = useMemo(() => [...new Set(services.map((s) => s.category))], [services]);

  const filtered = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    return services.filter((s) => {
      if (category !== "All" && s.category !== category) return false;
      if (tokens.length === 0) return true;
      const haystack = `${s.title} ${s.description} ${s.category} ${s.documents}`.toLowerCase();
      return tokens.every((t) => haystack.includes(t));
    });
  }, [services, query, category]);

  const groups = useMemo(
    () =>
      categories
        .map((c) => ({ name: c, items: filtered.filter((s) => s.category === c) }))
        .filter((g) => g.items.length > 0),
    [categories, filtered],
  );

  const toneFor = (c: string) => TILE_TONES[Math.max(0, categories.indexOf(c)) % TILE_TONES.length];

  return (
    <div>
      {/* Sticky search + category chips */}
      <div className="sticky top-[53px] z-20 -mx-4 bg-canvas/95 px-4 pt-1 pb-3 backdrop-blur sm:-mx-6 sm:px-6 lg:top-0 lg:-mx-8 lg:px-8">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search — PAN, Passport, Land Tax, PSC…"
            aria-label="Search services"
            className="h-13 w-full rounded-2xl border border-slate-200 bg-white pr-12 pl-12 text-[15px] shadow-sm transition outline-none placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/10"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="scrollbar-none -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
          {["All", ...categories].map((c) => {
            const count = c === "All" ? services.length : services.filter((s) => s.category === c).length;
            const active = category === c;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-bold whitespace-nowrap transition ${
                  active
                    ? "bg-brand text-white shadow-sm"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand/40"
                }`}
              >
                {c} <span className={active ? "text-blue-200" : "text-slate-400"}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-2 mb-3 text-[13px] font-semibold text-slate-500">
        {filtered.length} {filtered.length === 1 ? "service" : "services"}
        {query && <> matching “{query}”</>}
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="font-display text-lg font-extrabold text-ink">No service found</p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
            Many counter services aren&apos;t listed. Ask us on WhatsApp — we probably do it.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#1faa59] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#188a49]"
          >
            <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
          </a>
        </div>
      ) : (
        <div className="space-y-6">
          {groups.map((g) => {
            const CatIcon = getServiceIcon(categoryInfo(g.name).icon);
            return (
              <section key={g.name}>
                <h2 className="mb-2 flex items-center gap-2 px-1 font-display text-[15px] font-extrabold text-ink">
                  <CatIcon className="h-4.5 w-4.5 text-brand" />
                  {g.name}
                  <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                    {g.items.length}
                  </span>
                </h2>
                <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                  {g.items.map((s) => {
                    const Icon = getServiceIcon(s.icon);
                    return (
                      <Link
                        key={s.id}
                        href={`/services/${s.id}`}
                        className="group flex items-center gap-3.5 px-4 py-3.5 transition hover:bg-blue-50/60"
                      >
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${toneFor(s.category)}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] font-bold text-ink">{s.title}</span>
                          <span className="mt-0.5 line-clamp-1 block text-[13px] text-slate-500">
                            {s.description}
                          </span>
                        </span>
                        <span className="shrink-0 text-right text-[13px] font-extrabold whitespace-nowrap text-brand">
                          {s.price || "Ask"}
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand" />
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
