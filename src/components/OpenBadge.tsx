"use client";

import { useEffect, useState } from "react";
import { formatTime } from "@/lib/data-client";

function isOpenNow(openTime: string, closeTime: string): boolean {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const [oh, om] = openTime.split(":").map(Number);
  const [ch, cm] = closeTime.split(":").map(Number);
  const open = (oh || 0) * 60 + (om || 0);
  const close = (ch || 0) * 60 + (cm || 0);
  if (close <= open) return mins >= open || mins < close; // overnight
  return mins >= open && mins < close;
}

export default function OpenBadge({
  openTime,
  closeTime,
  variant = "dark",
}: {
  openTime: string;
  closeTime: string;
  variant?: "dark" | "light";
}) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOpen(isOpenNow(openTime, closeTime));
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, [openTime, closeTime]);

  if (open === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
        variant === "dark"
          ? "bg-white/10 text-white ring-1 ring-white/20"
          : "bg-white text-slate-700 ring-1 ring-slate-200"
      }`}
    >
      <span className="relative flex h-2 w-2">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
            open ? "bg-emerald-400" : "bg-rose-400"
          }`}
        />
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            open ? "bg-emerald-400" : "bg-rose-400"
          }`}
        />
      </span>
      {open
        ? `Open now · Closes ${formatTime(closeTime)}`
        : `Closed · Opens ${formatTime(openTime)}`}
    </span>
  );
}
