import Link from "next/link";
import type { ReactNode } from "react";
import { Clock, Lock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSettings } from "@/lib/data";
import { formatTime, telLink, whatsappLink } from "@/lib/data-client";
import BrandLogo from "./BrandLogo";
import OpenBadge from "./OpenBadge";
import WhatsAppFloat from "./WhatsAppFloat";
import { BottomNav, SidebarNav } from "./NavLinks";

/**
 * Page frame for the public site:
 *  - desktop: fixed navy sidebar on the left + content on the right
 *  - phone:   slim top bar + bottom tab bar + floating WhatsApp button
 */
export default async function SiteShell({ children }: { children: ReactNode }) {
  const settings = await getSettings();
  const wa = whatsappLink(settings, `Hello ${settings.businessName}, I have an enquiry.`);

  return (
    <div className="min-h-screen lg:pl-72 print:pl-0">
      {/* ---------- Desktop sidebar ---------- */}
      <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-72 flex-col bg-brand-dark text-white lg:flex">
        <div className="dot-texture flex flex-1 flex-col overflow-y-auto p-5">
          <Link href="/" aria-label={`${settings.businessName} home`} className="block">
            <BrandLogo
              businessName={settings.businessName}
              tagline={settings.tagline}
              variant="dark"
              size="md"
            />
          </Link>

          <div className="mt-6">
            <SidebarNav />
          </div>

          <div className="mt-auto space-y-3 pt-6">
            <OpenBadge openTime={settings.openTime} closeTime={settings.closeTime} variant="dark" />
            <a
              href={telLink(settings)}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-[15px] font-extrabold text-white shadow-lg shadow-black/20 transition hover:bg-red-700"
            >
              <Phone className="h-4.5 w-4.5" /> Call {settings.phone}
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#1faa59] px-4 py-3 text-[15px] font-extrabold text-white transition hover:bg-[#188a49]"
            >
              <MessageCircle className="h-4.5 w-4.5" /> WhatsApp Us
            </a>
            <p className="flex items-start gap-2 pt-1 text-xs leading-relaxed text-blue-100/75">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {settings.address}
            </p>
            <p className="flex items-start gap-2 text-xs leading-relaxed text-blue-100/75">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {settings.workingDays}, {formatTime(settings.openTime)} – {formatTime(settings.closeTime)}
            </p>
          </div>
        </div>
      </aside>

      {/* ---------- Phone top bar ---------- */}
      <header className="no-print sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-slate-200 bg-white/95 px-3 py-2 backdrop-blur lg:hidden">
        <Link href="/" aria-label={`${settings.businessName} home`}>
          <BrandLogo businessName={settings.businessName} tagline="" variant="light" size="sm" />
        </Link>
        <div className="flex items-center gap-2">
          <a
            href={telLink(settings)}
            aria-label="Call Cyber City"
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-2 text-[13px] font-extrabold text-white"
          >
            <Phone className="h-4 w-4" /> Call
          </a>
        </div>
      </header>

      {/* ---------- Page content ---------- */}
      <div className="mx-auto max-w-5xl px-4 pt-5 pb-28 sm:px-6 lg:px-8 lg:pt-8 lg:pb-12 print:px-0 print:pb-0">
        <main>{children}</main>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-[13px] text-slate-500 print:hidden">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="space-y-1.5">
              <p className="font-display text-sm font-extrabold text-ink">
                {settings.businessName} — {settings.tagline}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" /> {settings.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" /> {settings.phone}
                <span className="text-slate-300">|</span>
                <Mail className="h-3.5 w-3.5" /> {settings.email}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
              <Link href="/services" className="hover:text-brand">Services</Link>
              <Link href="/pricing" className="hover:text-brand">Price List</Link>
              <Link href="/notices" className="hover:text-brand">Notices</Link>
              <Link href="/contact" className="hover:text-brand">Contact</Link>
              <Link href="/admin" className="inline-flex items-center gap-1 text-slate-400 hover:text-brand">
                <Lock className="h-3 w-3" /> Owner login
              </Link>
            </div>
          </div>
          <p className="mt-5 text-xs text-slate-400">
            © {new Date().getFullYear()} {settings.businessName}. Prices are indicative; government fees are extra and paid at actuals with receipt.
          </p>
        </footer>
      </div>

      <WhatsAppFloat href={wa} />
      <BottomNav />
    </div>
  );
}
