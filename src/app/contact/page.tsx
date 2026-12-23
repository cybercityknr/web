import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone, PhoneCall } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import OpenBadge from "@/components/OpenBadge";
import EnquiryForm from "@/components/EnquiryForm";
import { getServices, getSettings } from "@/lib/data";
import { formatTime, telLink, whatsappLink } from "@/lib/data-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Visit",
  description:
    "Call, WhatsApp or visit Cyber City Internet Cafe & Online Services, Haji Building, Plaza Jn., Fort Road, Kannur-670001. Phone & WhatsApp 90611 15503.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;
  const [settings, services] = await Promise.all([getSettings(), getServices(true)]);

  const mapQuery = settings.mapQuery || settings.address;
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&output=embed`;
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
  const waNumber = (settings.whatsapp || settings.phone).replace(/\D/g, "");
  const titles = services.map((s) => s.title);
  const defaultService = sp.service && titles.includes(sp.service) ? sp.service : undefined;

  const actions = [
    {
      icon: PhoneCall,
      label: "Call",
      value: settings.phone,
      href: telLink(settings),
      cls: "bg-accent text-white hover:bg-red-700",
      external: false,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat now",
      href: whatsappLink(settings, `Hello ${settings.businessName}, I have an enquiry.`),
      cls: "bg-[#1faa59] text-white hover:bg-[#188a49]",
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: settings.email,
      href: `mailto:${settings.email}`,
      cls: "bg-brand text-white hover:bg-brand-light",
      external: false,
    },
    {
      icon: Navigation,
      label: "Directions",
      value: "Open in Maps",
      href: directions,
      cls: "bg-sky text-white hover:bg-sky-600",
      external: true,
    },
  ];

  return (
    <SiteShell>
      <PageHeader
        icon={Phone}
        title="Contact & Visit"
        subtitle="Call, message or walk in — we are happy to help."
      />

      {/* One-tap actions */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {actions.map((a) => (
          <a
            key={a.label}
            href={a.href}
            {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`flex flex-col items-start gap-3 rounded-2xl p-4 shadow-sm transition active:scale-[0.98] ${a.cls}`}
          >
            <a.icon className="h-7 w-7" />
            <span>
              <span className="block text-[11px] font-extrabold tracking-wider uppercase opacity-80">{a.label}</span>
              <span className="block text-[14px] font-extrabold break-all">{a.value}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Visit */}
        <section className="space-y-4">
          <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
            <h2 className="font-display text-lg font-extrabold text-ink">Opening hours</h2>
            <div className="mt-3">
              <OpenBadge openTime={settings.openTime} closeTime={settings.closeTime} variant="light" />
            </div>
            <p className="mt-3 flex items-start gap-2.5 text-[14.5px] text-slate-700">
              <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" />
              <span>
                <span className="font-bold">
                  {settings.workingDays}: {formatTime(settings.openTime)} – {formatTime(settings.closeTime)}
                </span>
                {settings.holidayNote && (
                  <span className="mt-0.5 block text-[13px] text-slate-500">{settings.holidayNote}</span>
                )}
              </span>
            </p>
            <p className="mt-3 flex items-start gap-2.5 text-[14.5px] text-slate-700">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" />
              <span className="font-semibold">{settings.address}</span>
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
            <iframe
              title="Cyber City location map"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0 sm:h-80"
            />
          </div>
        </section>

        {/* Request form */}
        <section id="request" className="scroll-mt-24">
          <EnquiryForm serviceTitles={titles} waNumber={waNumber} defaultService={defaultService} />
        </section>
      </div>
    </SiteShell>
  );
}
