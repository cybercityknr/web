"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";

export default function EnquiryForm({
  serviceTitles,
  waNumber,
  defaultService,
}: {
  serviceTitles: string[];
  waNumber: string;
  /** Pre-selects a service (e.g. when arriving from a service page). */
  defaultService?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService || "General Enquiry");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, service, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setState("error");
        return;
      }
      setState("sent");
    } catch {
      setError("Network error. Please call us instead.");
      setState("error");
    }
  };

  const waText = encodeURIComponent(
    `Hello Cyber City, I am ${name || "a customer"}. I need: ${service}. ${message}`.trim(),
  );

  if (state === "sent") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-3 font-display text-xl font-bold text-emerald-900">
          Request received!
        </h3>
        <p className="mx-auto mt-1 max-w-sm text-sm text-emerald-800">
          Thanks {name.split(" ")[0]} — we will call you back on{" "}
          <strong>{phone}</strong> shortly during working hours.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <a
            href={`https://wa.me/${waNumber}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
          </a>
          <button
            onClick={() => {
              setState("idle");
              setName("");
              setPhone("");
              setMessage("");
              setService("General Enquiry");
            }}
            className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  const inputCls =
    "h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-[15px] outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 placeholder:text-slate-400";

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h3 className="font-display text-lg font-bold text-slate-900">
        Request a service / callback
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Tell us what you need — we&apos;ll call back with the document checklist
        and total cost. No advance payment.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[13px] font-bold text-slate-700">
            Your name *
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Anjali Kumar"
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-bold text-slate-700">
            Mobile number *
          </label>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile"
            inputMode="tel"
            className={inputCls}
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-[13px] font-bold text-slate-700">
          Service needed
        </label>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={inputCls}
        >
          <option>General Enquiry</option>
          {serviceTitles.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
          <option>Other (describe below)</option>
        </select>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-[13px] font-bold text-slate-700">
          Message (optional)
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder="e.g. Need KEAM application filled before Friday. What documents should I bring?"
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-[15px] outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 placeholder:text-slate-400"
        />
      </div>

      {state === "error" && (
        <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 ring-1 ring-rose-100">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-[15px] font-bold text-white shadow-sm transition hover:bg-teal-800 disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {state === "sending" ? "Sending…" : "Send Request"}
      </button>
      <p className="mt-3 text-xs text-slate-400">
        We usually respond within working hours (Mon–Sat, 9 AM – 9 PM).
      </p>
    </form>
  );
}
