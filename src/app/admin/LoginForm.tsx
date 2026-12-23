"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

export default function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Incorrect password.");
        setBusy(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Network error — please try again.");
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-teal-950 px-4">
      <div className="dot-texture w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <BrandLogo
          businessName="Cyber City"
          tagline="Internet Cafe & Online Services"
          variant="light"
          size="lg"
        />
        <h1 className="mt-5 font-display text-xl font-extrabold text-slate-900">
          Owner Login
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Update services, prices, notices, timings and contact details. Changes
          go live on the website immediately — no coding needed.
        </p>

        <form onSubmit={submit} className="mt-6">
          <label className="mb-1.5 block text-[13px] font-bold text-slate-700">
            Admin password
          </label>
          <div className="relative">
            <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoFocus
              className="h-12 w-full rounded-xl border border-slate-300 pr-3 pl-10 text-[15px] outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
            />
          </div>
          {error && (
            <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700 ring-1 ring-rose-100">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-bold text-white transition hover:bg-teal-800 disabled:opacity-60"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            Login to Update Panel
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          Owner access only. Your password is the <code>ADMIN_PASSWORD</code>{" "}
          you set in your hosting settings.
        </p>
      </div>
    </div>
  );
}
