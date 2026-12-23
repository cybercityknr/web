"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Home, LayoutGrid, Phone, Tags } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home", long: "Home", icon: Home },
  { href: "/services", label: "Services", long: "All Services", icon: LayoutGrid },
  { href: "/pricing", label: "Prices", long: "Price List", icon: Tags },
  { href: "/notices", label: "Notices", long: "Notice Board", icon: Bell },
  { href: "/contact", label: "Contact", long: "Contact & Visit", icon: Phone },
];

function useIsActive() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Left sidebar menu (desktop). */
export function SidebarNav() {
  const isActive = useIsActive();
  return (
    <nav aria-label="Main menu" className="space-y-1">
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] font-bold transition ${
              active
                ? "bg-white/15 text-white"
                : "text-blue-100/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            {active && (
              <span className="absolute top-2 bottom-2 -left-3 w-1 rounded-r-full bg-accent" />
            )}
            <item.icon className="h-5 w-5 shrink-0" />
            {item.long}
          </Link>
        );
      })}
    </nav>
  );
}

/** Bottom tab bar (phones & tablets). */
export function BottomNav() {
  const isActive = useIsActive();
  return (
    <nav
      aria-label="Quick menu"
      className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(6,43,122,0.08)] lg:hidden"
    >
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative flex flex-col items-center gap-0.5 px-1 pt-2.5 pb-2 text-[11px] font-bold transition ${
              active ? "text-brand" : "text-slate-400 active:text-brand"
            }`}
          >
            {active && (
              <span className="absolute top-0 h-[3px] w-8 rounded-b-full bg-accent" />
            )}
            <item.icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.4 : 2} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
