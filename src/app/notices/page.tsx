import type { Metadata } from "next";
import { Bell, ExternalLink, Pin } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import { getNotices } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Notice Board",
  description:
    "Latest updates from Cyber City, Kannur — exam application deadlines, scholarship notices, new services and offers.",
};

function formatDate(d: Date | string | null): string | null {
  if (!d) return null;
  const date = new Date(d);
  if (Number.isNaN(date.getTime()) || date.getFullYear() < 2000) return null;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default async function NoticesPage() {
  const notices = await getNotices(true);

  return (
    <SiteShell>
      <PageHeader
        icon={Bell}
        title="Notice Board"
        subtitle="Exam deadlines, new services and important updates from the shop."
      />

      <div className="space-y-3">
        {notices.map((n) => {
          const date = formatDate(n.createdAt);
          return (
            <article
              key={n.id}
              className={`rounded-2xl bg-white p-5 shadow-sm ring-1 ${
                n.pinned ? "ring-accent/40" : "ring-slate-200"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-accent px-2 py-1 text-[10px] font-black tracking-wider text-white uppercase">
                  {n.badge}
                </span>
                {n.pinned && (
                  <span className="inline-flex items-center gap-1 text-[12px] font-bold text-accent">
                    <Pin className="h-3.5 w-3.5" /> Pinned
                  </span>
                )}
                {date && <span className="ml-auto text-[12px] font-semibold text-slate-400">{date}</span>}
              </div>
              <h2 className="mt-2.5 font-display text-lg leading-snug font-extrabold text-ink">{n.title}</h2>
              {n.body && <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate-600">{n.body}</p>}
              {n.linkUrl && (
                <a
                  href={n.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand hover:underline"
                >
                  Open link <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          );
        })}
        {notices.length === 0 && (
          <p className="rounded-2xl bg-white p-10 text-center text-sm text-slate-500 ring-1 ring-slate-200">
            No notices right now — check back soon.
          </p>
        )}
      </div>
    </SiteShell>
  );
}
