"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BellRing,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  LayoutDashboard,
  Loader2,
  LogOut,
  Megaphone,
  MessageSquareText,
  Pencil,
  Phone,
  Pin,
  Plus,
  RefreshCw,
  Save,
  Settings as SettingsIcon,
  Star,
  Tags,
  Trash2,
  Wrench,
  X,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import type {
  Enquiry,
  Notice,
  PriceItem,
  Service,
  SiteSettings,
} from "@/db/schema";
import { SUGGESTED_CATEGORIES } from "@/lib/data-client";
import { ICON_NAMES, getServiceIcon } from "@/lib/icons";

/* ---------------- shared bits ---------------- */

const inputCls =
  "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 placeholder:text-slate-400";
const textareaCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 placeholder:text-slate-400";
const labelCls = "mb-1 block text-xs font-bold tracking-wide text-slate-600 uppercase";

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

type Toast = { kind: "ok" | "err"; text: string } | null;

async function api(path: string, method: string, body?: unknown) {
  const res = await fetch(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 500 && !data.error) {
      throw new Error(
        "Could not save — no database is connected. Your website still shows all content, but online editing needs the free database (Step 3 of the Hosting Guide).",
      );
    }
    throw new Error(data.error || "Request failed");
  }
  return data;
}

/* ---------------- main component ---------------- */

type Tab = "overview" | "settings" | "services" | "notices" | "pricing" | "enquiries";

export default function AdminDashboard({
  initialSettings,
  initialServices,
  initialNotices,
  initialPricing,
  initialEnquiries,
  databaseUp,
}: {
  initialSettings: SiteSettings;
  initialServices: Service[];
  initialNotices: Notice[];
  initialPricing: PriceItem[];
  initialEnquiries: Enquiry[];
  databaseUp: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [toast, setToast] = useState<Toast>(null);

  const [settings, setSettings] = useState(initialSettings);
  const [serviceList, setServiceList] = useState(initialServices);
  const [noticeList, setNoticeList] = useState(initialNotices);
  const [priceList, setPriceList] = useState(initialPricing);
  const [enquiryList, setEnquiryList] = useState(initialEnquiries);

  const showToast = (kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    setTimeout(() => setToast(null), 3200);
  };

  const newEnquiries = enquiryList.filter((e) => e.status === "new").length;

  const tabs: { key: Tab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "settings", label: "Site Settings", icon: SettingsIcon },
    { key: "services", label: "Services", icon: Wrench },
    { key: "notices", label: "Notice Board", icon: BellRing },
    { key: "pricing", label: "Price List", icon: Tags },
    { key: "enquiries", label: "Enquiries", icon: MessageSquareText, badge: newEnquiries },
  ];

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-teal-950 text-white shadow">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <BrandLogo
            businessName={settings.businessName}
            tagline="Website Update Panel"
            variant="dark"
            size="sm"
          />
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => router.refresh()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-bold ring-1 ring-white/20 transition hover:bg-white/20"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
            <a
              href="/hosting-guide.html"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-bold ring-1 ring-white/20 transition hover:bg-white/20 sm:inline-flex"
            >
              <BookOpen className="h-3.5 w-3.5" /> Hosting Guide
            </a>
            <a
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-2 text-xs font-extrabold text-teal-950 transition hover:bg-amber-300"
            >
              <ExternalLink className="h-3.5 w-3.5" /> View Website
            </a>
            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-bold ring-1 ring-white/20 transition hover:bg-rose-600"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
        {/* Tabs */}
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-bold whitespace-nowrap transition ${
                tab === t.key
                  ? "bg-white text-teal-950"
                  : "text-teal-100 hover:bg-white/10"
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
              {t.badge ? (
                <span className="rounded-full bg-rose-500 px-1.5 text-[11px] font-extrabold text-white">
                  {t.badge}
                </span>
              ) : null}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {!databaseUp && (
          <div className="mb-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:p-5">
            <h3 className="flex items-center gap-2 font-display font-bold text-amber-900">
              <Wrench className="h-5 w-5" /> Editing is paused — no database connected
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-amber-900/85">
              Your website is <b>fully live and showing all content</b> — services,
              prices, notices and contact details are built in. To change them online,
              complete <b>Step 3 of the Hosting Guide</b> (create the free database and
              set <code className="rounded bg-amber-100 px-1 font-bold">DATABASE_URL</code>).
            </p>
            <a
              href="/hosting-guide.html"
              target="_blank"
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-[13px] font-bold text-white hover:bg-amber-700"
            >
              <BookOpen className="h-3.5 w-3.5" /> Open Hosting Guide
            </a>
          </div>
        )}
        {tab === "overview" && (
          <Overview
            settings={settings}
            services={serviceList}
            notices={noticeList}
            pricing={priceList}
            enquiries={enquiryList}
            go={setTab}
          />
        )}
        {tab === "settings" && (
          <SettingsForm
            settings={settings}
            onSaved={(s) => {
              setSettings(s);
              showToast("ok", "Settings saved — live on the website now.");
            }}
            onError={(m) => showToast("err", m)}
          />
        )}
        {tab === "services" && (
          <ServicesManager
            items={serviceList}
            setItems={setServiceList}
            notify={showToast}
          />
        )}
        {tab === "notices" && (
          <NoticesManager
            items={noticeList}
            setItems={setNoticeList}
            notify={showToast}
          />
        )}
        {tab === "pricing" && (
          <PricingManager
            items={priceList}
            setItems={setPriceList}
            notify={showToast}
          />
        )}
        {tab === "enquiries" && (
          <EnquiriesManager
            items={enquiryList}
            setItems={setEnquiryList}
            notify={showToast}
          />
        )}
      </main>

      {toast && (
        <div
          className={`fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold shadow-2xl ${
            toast.kind === "ok"
              ? "bg-emerald-600 text-white"
              : "bg-rose-600 text-white"
          }`}
        >
          {toast.kind === "ok" ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <X className="h-4 w-4" />
          )}
          {toast.text}
        </div>
      )}
    </div>
  );
}

/* ---------------- overview ---------------- */

function Overview({
  settings,
  services,
  notices,
  pricing,
  enquiries,
  go,
}: {
  settings: SiteSettings;
  services: Service[];
  notices: Notice[];
  pricing: PriceItem[];
  enquiries: Enquiry[];
  go: (t: Tab) => void;
}) {
  const newCount = enquiries.filter((e) => e.status === "new").length;
  const cards = [
    { label: "Active services", value: services.filter((s) => s.active).length, tab: "services" as Tab },
    { label: "Live notices", value: notices.filter((n) => n.active).length, tab: "notices" as Tab },
    { label: "Price-list items", value: pricing.filter((p) => p.active).length, tab: "pricing" as Tab },
    { label: "New enquiries", value: newCount, tab: "enquiries" as Tab },
  ];
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <button
            key={c.label}
            onClick={() => go(c.tab)}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-teal-300 hover:shadow"
          >
            <p className="font-display text-3xl font-extrabold text-teal-900">
              {c.value}
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-500">{c.label}</p>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display font-bold text-slate-900">
            Currently shown on the website
          </h3>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex gap-2">
              <dt className="w-32 shrink-0 font-semibold text-slate-400">Announcement</dt>
              <dd className="text-slate-700">{settings.announcement || "—"}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-32 shrink-0 font-semibold text-slate-400">Phone</dt>
              <dd className="text-slate-700">{settings.phone}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-32 shrink-0 font-semibold text-slate-400">Hours</dt>
              <dd className="text-slate-700">
                {settings.workingDays} · {settings.openTime} – {settings.closeTime}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-32 shrink-0 font-semibold text-slate-400">Address</dt>
              <dd className="text-slate-700">{settings.address}</dd>
            </div>
          </dl>
          <button
            onClick={() => go("settings")}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-[13px] font-bold text-white hover:bg-teal-800"
          >
            <Pencil className="h-3.5 w-3.5" /> Edit details
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display font-bold text-slate-900">
            Latest enquiries
          </h3>
          {enquiries.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              No enquiries yet. They appear here when customers submit the
              request form on the website.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {enquiries.slice(0, 5).map((e) => (
                <li key={e.id} className="flex items-center gap-3 py-2.5 text-sm">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      e.status === "new" ? "bg-rose-500" : "bg-emerald-500"
                    }`}
                  />
                  <span className="font-semibold text-slate-800">{e.name}</span>
                  <span className="truncate text-slate-500">{e.service}</span>
                  <span className="ml-auto shrink-0 text-xs text-slate-400">
                    {e.createdAt
                      ? new Date(e.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })
                      : ""}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <button
            onClick={() => go("enquiries")}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-[13px] font-bold text-white hover:bg-teal-800"
          >
            <MessageSquareText className="h-3.5 w-3.5" /> Manage enquiries
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <h3 className="flex items-center gap-2 font-display font-bold text-amber-900">
          <Megaphone className="h-5 w-5" /> How updating works
        </h3>
        <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-amber-900/80">
          <li>Use the tabs above to correct prices, add new services, or post deadline notices.</li>
          <li>Every change is saved to the database and appears on the public website instantly — no redeployment.</li>
          <li>Hide a service temporarily with the eye button instead of deleting it.</li>
          <li>Change the admin password by setting <code className="rounded bg-amber-100 px-1 font-bold">ADMIN_PASSWORD</code> in your hosting environment settings.</li>
        </ul>
      </div>
    </div>
  );
}

/* ---------------- settings ---------------- */

function SettingsForm({
  settings,
  onSaved,
  onError,
}: {
  settings: SiteSettings;
  onSaved: (s: SiteSettings) => void;
  onError: (m: string) => void;
}) {
  const [form, setForm] = useState(settings);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof SiteSettings, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const data = await api("/api/admin/settings", "PUT", form);
      onSaved(data.settings);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      onSubmit={save}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 className="font-display text-lg font-extrabold text-slate-900">
        Site Settings
      </h2>
      <p className="mt-0.5 text-sm text-slate-500">
        Business details shown across the whole website.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Business name">
          <input className={inputCls} value={form.businessName} onChange={(e) => set("businessName", e.target.value)} />
        </Field>
        <Field label="Tagline">
          <input className={inputCls} value={form.tagline} onChange={(e) => set("tagline", e.target.value)} />
        </Field>
        <Field label="Phone (displayed, tap-to-call)" className="sm:col-span-1">
          <input className={inputCls} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 98XXX XXXXX" />
        </Field>
        <Field label="WhatsApp number (with country code)">
          <input className={inputCls} value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="9198XXXXXXXX" />
        </Field>
        <Field label="Email">
          <input className={inputCls} value={form.email} onChange={(e) => set("email", e.target.value)} />
        </Field>
        <Field label="Map search text (for Google Map)">
          <input className={inputCls} value={form.mapQuery} onChange={(e) => set("mapQuery", e.target.value)} placeholder="Cyber City Kannur" />
        </Field>
        <Field label="Full address" className="sm:col-span-2">
          <textarea className={textareaCls} rows={2} value={form.address} onChange={(e) => set("address", e.target.value)} />
        </Field>
      </div>

      <h3 className="mt-7 font-display font-bold text-slate-900">Timings</h3>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Opens at">
          <input type="time" className={inputCls} value={form.openTime} onChange={(e) => set("openTime", e.target.value)} />
        </Field>
        <Field label="Closes at">
          <input type="time" className={inputCls} value={form.closeTime} onChange={(e) => set("closeTime", e.target.value)} />
        </Field>
        <Field label="Working days">
          <input className={inputCls} value={form.workingDays} onChange={(e) => set("workingDays", e.target.value)} placeholder="Monday – Saturday" />
        </Field>
        <Field label="Holiday / Sunday note">
          <input className={inputCls} value={form.holidayNote} onChange={(e) => set("holidayNote", e.target.value)} />
        </Field>
      </div>

      <h3 className="mt-7 font-display font-bold text-slate-900">Homepage text</h3>
      <div className="mt-3 grid gap-4">
        <Field label="Top announcement bar">
          <input className={inputCls} value={form.announcement} onChange={(e) => set("announcement", e.target.value)} placeholder="Shown in the thin bar at the very top of every page" />
        </Field>
        <Field label="Hero headline">
          <input className={inputCls} value={form.heroTitle} onChange={(e) => set("heroTitle", e.target.value)} />
        </Field>
        <Field label="Hero sub-text">
          <textarea className={textareaCls} rows={3} value={form.heroSubtitle} onChange={(e) => set("heroSubtitle", e.target.value)} />
        </Field>
        <Field label="About text">
          <textarea className={textareaCls} rows={4} value={form.aboutText} onChange={(e) => set("aboutText", e.target.value)} />
        </Field>
      </div>

      <button
        type="submit"
        disabled={busy}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        Save Settings
      </button>
    </form>
  );
}

/* ---------------- services ---------------- */

const emptyService: Omit<Service, "id" | "createdAt"> = {
  title: "",
  description: "",
  documents: "",
  category: "Government & Exams",
  icon: "FileText",
  price: "",
  popular: false,
  active: true,
  sortOrder: 0,
};

function ServicesManager({
  items,
  setItems,
  notify,
}: {
  items: Service[];
  setItems: (s: Service[]) => void;
  notify: (kind: "ok" | "err", text: string) => void;
}) {
  const [editing, setEditing] = useState<Omit<Service, "id" | "createdAt">>(emptyService);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");

  const sorted = useMemo(
    () =>
      [...items]
        .filter(
          (s) =>
            !filter ||
            s.title.toLowerCase().includes(filter.toLowerCase()) ||
            s.category.toLowerCase().includes(filter.toLowerCase()),
        )
        .sort((a, b) => a.category.localeCompare(b.category) || a.sortOrder - b.sortOrder),
    [items, filter],
  );

  const startEdit = (s: Service) => {
    setEditingId(s.id);
    setEditing({ ...s });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditingId(null);
    setEditing(emptyService);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing.title.trim()) return notify("err", "Service title is required.");
    setBusy(true);
    try {
      if (editingId) {
        const data = await api(`/api/admin/services/${editingId}`, "PUT", editing);
        setItems(items.map((s) => (s.id === editingId ? data.service : s)));
        notify("ok", `“${data.service.title}” updated.`);
      } else {
        const data = await api("/api/admin/services", "POST", editing);
        setItems([...items, data.service]);
        notify("ok", `“${data.service.title}” added to the website.`);
      }
      resetForm();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const toggle = async (s: Service, key: "active" | "popular") => {
    try {
      const data = await api(`/api/admin/services/${s.id}`, "PUT", { [key]: !s[key] });
      setItems(items.map((x) => (x.id === s.id ? data.service : x)));
    } catch {
      notify("err", "Update failed");
    }
  };

  const remove = async (s: Service) => {
    if (!confirm(`Delete “${s.title}” permanently?`)) return;
    try {
      await api(`/api/admin/services/${s.id}`, "DELETE");
      setItems(items.filter((x) => x.id !== s.id));
      if (editingId === s.id) resetForm();
      notify("ok", "Service deleted.");
    } catch {
      notify("err", "Delete failed");
    }
  };

  return (
    <div>
      <form onSubmit={save} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="font-display text-lg font-extrabold text-slate-900">
          {editingId ? "Edit Service" : "Add New Service"}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Service title *">
            <input className={inputCls} value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="e.g. Income Certificate" />
          </Field>
          <Field label="Category (type or pick)">
            <input className={inputCls} list="service-categories" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} />
            <datalist id="service-categories">
              {SUGGESTED_CATEGORIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </Field>
          <Field label="Price shown (e.g. From ₹100)" >
            <input className={inputCls} value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} placeholder="₹100 / card" />
          </Field>
          <Field label="Display order (lower = first)">
            <input type="number" className={inputCls} value={editing.sortOrder} onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })} />
          </Field>
          <Field label="Description" className="sm:col-span-2">
            <textarea className={textareaCls} rows={2} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} placeholder="Short, helpful description shown on the service page" />
          </Field>
          <Field label="Documents to bring (one per line)" className="sm:col-span-2">
            <textarea className={textareaCls} rows={4} value={editing.documents} onChange={(e) => setEditing({ ...editing, documents: e.target.value })} placeholder={"Aadhaar card\nPassport-size photo\nMobile number linked with Aadhaar"} />
          </Field>
        </div>

        <Field label="Icon">
          <div className="flex flex-wrap gap-1.5">
            {ICON_NAMES.map((name) => {
              const Icon = getServiceIcon(name);
              const selected = editing.icon === name;
              return (
                <button
                  type="button"
                  key={name}
                  title={name}
                  onClick={() => setEditing({ ...editing, icon: name })}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                    selected
                      ? "bg-teal-700 text-white"
                      : "bg-slate-100 text-slate-500 hover:bg-teal-50 hover:text-teal-700"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </button>
              );
            })}
          </div>
        </Field>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
            <input type="checkbox" checked={editing.popular} onChange={(e) => setEditing({ ...editing, popular: e.target.checked })} className="h-4 w-4 accent-teal-700" />
            Show in “Quick Access” on homepage
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
            <input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} className="h-4 w-4 accent-teal-700" />
            Visible on website
          </label>
          <div className="ml-auto flex gap-2">
            {editingId && (
              <button type="button" onClick={resetForm} className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-200">
                Cancel
              </button>
            )}
            <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {editingId ? "Save Changes" : "Add Service"}
            </button>
          </div>
        </div>
      </form>

      <div className="mt-5 flex items-center gap-3">
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search services…"
          className="h-11 w-full max-w-sm rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-teal-600"
        />
        <span className="text-sm text-slate-500">
          {sorted.length} of {items.length} services
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <ul className="divide-y divide-slate-100">
          {sorted.map((s) => {
            const Icon = getServiceIcon(s.icon);
            return (
              <li key={s.id} className={`flex items-center gap-3 px-4 py-3 ${s.active ? "" : "opacity-55"}`}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-slate-800">
                    {s.title}
                    {s.popular && <Star className="ml-1.5 inline h-3.5 w-3.5 fill-amber-500 text-amber-500" />}
                  </span>
                  <span className="block truncate text-xs text-slate-400">
                    {s.category} · {s.price || "no price"}
                  </span>
                </span>
                <button onClick={() => toggle(s, "popular")} title="Toggle popular" className={`rounded-lg p-2 ${s.popular ? "text-amber-500" : "text-slate-300 hover:text-amber-500"}`}>
                  <Star className="h-4.5 w-4.5" />
                </button>
                <button onClick={() => toggle(s, "active")} title={s.active ? "Hide from website" : "Show on website"} className="rounded-lg p-2 text-slate-400 hover:text-teal-700">
                  {s.active ? <Eye className="h-4.5 w-4.5" /> : <EyeOff className="h-4.5 w-4.5" />}
                </button>
                <button onClick={() => startEdit(s)} title="Edit" className="rounded-lg p-2 text-slate-400 hover:text-teal-700">
                  <Pencil className="h-4.5 w-4.5" />
                </button>
                <button onClick={() => remove(s)} title="Delete" className="rounded-lg p-2 text-slate-400 hover:text-rose-600">
                  <Trash2 className="h-4.5 w-4.5" />
                </button>
              </li>
            );
          })}
          {sorted.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-slate-400">
              No services match your search.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- notices ---------------- */

const emptyNotice: Omit<Notice, "id" | "createdAt"> = {
  title: "",
  body: "",
  linkUrl: "",
  badge: "Info",
  pinned: false,
  active: true,
};

function NoticesManager({
  items,
  setItems,
  notify,
}: {
  items: Notice[];
  setItems: (n: Notice[]) => void;
  notify: (kind: "ok" | "err", text: string) => void;
}) {
  const [editing, setEditing] = useState(emptyNotice);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setEditing(emptyNotice);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing.title.trim()) return notify("err", "Notice title is required.");
    setBusy(true);
    try {
      if (editingId) {
        const data = await api(`/api/admin/notices/${editingId}`, "PUT", editing);
        setItems(items.map((n) => (n.id === editingId ? data.notice : n)));
        notify("ok", "Notice updated.");
      } else {
        const data = await api("/api/admin/notices", "POST", editing);
        setItems([data.notice, ...items]);
        notify("ok", "Notice published on the website.");
      }
      resetForm();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const toggle = async (n: Notice, key: "active" | "pinned") => {
    try {
      const data = await api(`/api/admin/notices/${n.id}`, "PUT", { [key]: !n[key] });
      setItems(items.map((x) => (x.id === n.id ? data.notice : x)));
    } catch {
      notify("err", "Update failed");
    }
  };

  const remove = async (n: Notice) => {
    if (!confirm("Delete this notice permanently?")) return;
    try {
      await api(`/api/admin/notices/${n.id}`, "DELETE");
      setItems(items.filter((x) => x.id !== n.id));
      if (editingId === n.id) resetForm();
      notify("ok", "Notice deleted.");
    } catch {
      notify("err", "Delete failed");
    }
  };

  return (
    <div>
      <form onSubmit={save} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="font-display text-lg font-extrabold text-slate-900">
          {editingId ? "Edit Notice" : "Post a Notice"}
        </h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Deadlines, new services and offers appear on the homepage notice board.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Title *" className="sm:col-span-2">
            <input className={inputCls} value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="e.g. KEAM application last date extended" />
          </Field>
          <Field label="Details" className="sm:col-span-2">
            <textarea className={textareaCls} rows={3} value={editing.body} onChange={(e) => setEditing({ ...editing, body: e.target.value })} />
          </Field>
          <Field label="Badge">
            <select className={inputCls} value={editing.badge} onChange={(e) => setEditing({ ...editing, badge: e.target.value })}>
              {["Info", "New", "Deadline", "Offer"].map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </Field>
          <Field label="External link (optional)">
            <input className={inputCls} value={editing.linkUrl} onChange={(e) => setEditing({ ...editing, linkUrl: e.target.value })} placeholder="https://…" />
          </Field>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
            <input type="checkbox" checked={editing.pinned} onChange={(e) => setEditing({ ...editing, pinned: e.target.checked })} className="h-4 w-4 accent-teal-700" />
            Pin to top
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
            <input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} className="h-4 w-4 accent-teal-700" />
            Visible on website
          </label>
          <div className="ml-auto flex gap-2">
            {editingId && (
              <button type="button" onClick={resetForm} className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-200">
                Cancel
              </button>
            )}
            <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {editingId ? "Save Changes" : "Publish Notice"}
            </button>
          </div>
        </div>
      </form>

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <ul className="divide-y divide-slate-100">
          {items.map((n) => (
            <li key={n.id} className={`flex items-start gap-3 px-4 py-3.5 ${n.active ? "" : "opacity-55"}`}>
              <span className="mt-0.5 rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-extrabold text-teal-800 uppercase">
                {n.badge}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-slate-800">
                  {n.title}
                  {n.pinned && <Pin className="ml-1.5 inline h-3.5 w-3.5 fill-amber-500 text-amber-500" />}
                </span>
                {n.body && <span className="mt-0.5 line-clamp-2 block text-[13px] text-slate-500">{n.body}</span>}
                <span className="mt-0.5 block text-[11px] text-slate-400">
                  {n.createdAt ? new Date(n.createdAt).toLocaleString("en-IN") : ""}
                </span>
              </span>
              <button onClick={() => toggle(n, "pinned")} title="Pin/unpin" className={`rounded-lg p-2 ${n.pinned ? "text-amber-500" : "text-slate-300 hover:text-amber-500"}`}>
                <Pin className="h-4.5 w-4.5" />
              </button>
              <button onClick={() => toggle(n, "active")} title={n.active ? "Hide" : "Show"} className="rounded-lg p-2 text-slate-400 hover:text-teal-700">
                {n.active ? <Eye className="h-4.5 w-4.5" /> : <EyeOff className="h-4.5 w-4.5" />}
              </button>
              <button onClick={() => { setEditingId(n.id); setEditing({ ...n }); window.scrollTo({ top: 0, behavior: "smooth" }); }} title="Edit" className="rounded-lg p-2 text-slate-400 hover:text-teal-700">
                <Pencil className="h-4.5 w-4.5" />
              </button>
              <button onClick={() => remove(n)} title="Delete" className="rounded-lg p-2 text-slate-400 hover:text-rose-600">
                <Trash2 className="h-4.5 w-4.5" />
              </button>
            </li>
          ))}
          {items.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-slate-400">No notices yet.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- pricing ---------------- */

const emptyPrice: Omit<PriceItem, "id" | "createdAt"> = {
  item: "",
  details: "",
  price: "",
  active: true,
  sortOrder: 0,
};

function PricingManager({
  items,
  setItems,
  notify,
}: {
  items: PriceItem[];
  setItems: (p: PriceItem[]) => void;
  notify: (kind: "ok" | "err", text: string) => void;
}) {
  const [editing, setEditing] = useState(emptyPrice);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  const sorted = useMemo(
    () => [...items].sort((a, b) => a.sortOrder - b.sortOrder),
    [items],
  );

  const resetForm = () => {
    setEditingId(null);
    setEditing(emptyPrice);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing.item.trim()) return notify("err", "Item name is required.");
    setBusy(true);
    try {
      if (editingId) {
        const data = await api(`/api/admin/pricing/${editingId}`, "PUT", editing);
        setItems(items.map((p) => (p.id === editingId ? data.priceItem : p)));
        notify("ok", "Price updated.");
      } else {
        const data = await api("/api/admin/pricing", "POST", editing);
        setItems([...items, data.priceItem]);
        notify("ok", "Price item added.");
      }
      resetForm();
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const toggle = async (p: PriceItem) => {
    try {
      const data = await api(`/api/admin/pricing/${p.id}`, "PUT", { active: !p.active });
      setItems(items.map((x) => (x.id === p.id ? data.priceItem : x)));
    } catch {
      notify("err", "Update failed");
    }
  };

  const remove = async (p: PriceItem) => {
    if (!confirm(`Delete “${p.item}” from the price list?`)) return;
    try {
      await api(`/api/admin/pricing/${p.id}`, "DELETE");
      setItems(items.filter((x) => x.id !== p.id));
      if (editingId === p.id) resetForm();
      notify("ok", "Price item deleted.");
    } catch {
      notify("err", "Delete failed");
    }
  };

  return (
    <div>
      <form onSubmit={save} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="font-display text-lg font-extrabold text-slate-900">
          {editingId ? "Edit Price Item" : "Add Price Item"}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Item *">
            <input className={inputCls} value={editing.item} onChange={(e) => setEditing({ ...editing, item: e.target.value })} placeholder="Colour Print (A4)" />
          </Field>
          <Field label="Details">
            <input className={inputCls} value={editing.details} onChange={(e) => setEditing({ ...editing, details: e.target.value })} placeholder="Per page" />
          </Field>
          <Field label="Price">
            <input className={inputCls} value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} placeholder="₹10" />
          </Field>
          <Field label="Display order">
            <input type="number" className={inputCls} value={editing.sortOrder} onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })} />
          </Field>
        </div>
        <div className="mt-4 flex items-center gap-4">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
            <input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} className="h-4 w-4 accent-teal-700" />
            Visible on website
          </label>
          <div className="ml-auto flex gap-2">
            {editingId && (
              <button type="button" onClick={resetForm} className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-200">
                Cancel
              </button>
            )}
            <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {editingId ? "Save Changes" : "Add Item"}
            </button>
          </div>
        </div>
      </form>

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs tracking-wide text-slate-500 uppercase">
              <th className="px-4 py-3 font-bold">Item</th>
              <th className="hidden px-4 py-3 font-bold md:table-cell">Details</th>
              <th className="px-4 py-3 text-right font-bold">Price</th>
              <th className="px-4 py-3 text-right font-bold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sorted.map((p) => (
              <tr key={p.id} className={p.active ? "" : "opacity-55"}>
                <td className="px-4 py-3 font-semibold text-slate-800">{p.item}</td>
                <td className="hidden px-4 py-3 text-slate-500 md:table-cell">{p.details}</td>
                <td className="px-4 py-3 text-right font-extrabold text-teal-800">{p.price}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button onClick={() => toggle(p)} title={p.active ? "Hide" : "Show"} className="rounded-lg p-2 text-slate-400 hover:text-teal-700">
                      {p.active ? <Eye className="h-4.5 w-4.5" /> : <EyeOff className="h-4.5 w-4.5" />}
                    </button>
                    <button onClick={() => { setEditingId(p.id); setEditing({ ...p }); window.scrollTo({ top: 0, behavior: "smooth" }); }} title="Edit" className="rounded-lg p-2 text-slate-400 hover:text-teal-700">
                      <Pencil className="h-4.5 w-4.5" />
                    </button>
                    <button onClick={() => remove(p)} title="Delete" className="rounded-lg p-2 text-slate-400 hover:text-rose-600">
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                  No price items yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- enquiries ---------------- */

function EnquiriesManager({
  items,
  setItems,
  notify,
}: {
  items: Enquiry[];
  setItems: (e: Enquiry[]) => void;
  notify: (kind: "ok" | "err", text: string) => void;
}) {
  const setStatus = async (e: Enquiry, status: "new" | "done") => {
    try {
      const data = await api(`/api/admin/enquiries/${e.id}`, "PATCH", { status });
      setItems(items.map((x) => (x.id === e.id ? data.enquiry : x)));
    } catch {
      notify("err", "Update failed");
    }
  };

  const remove = async (e: Enquiry) => {
    if (!confirm("Delete this enquiry?")) return;
    try {
      await api(`/api/admin/enquiries/${e.id}`, "DELETE");
      setItems(items.filter((x) => x.id !== e.id));
      notify("ok", "Enquiry deleted.");
    } catch {
      notify("err", "Delete failed");
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {items.length === 0 ? (
        <p className="px-5 py-12 text-center text-sm text-slate-400">
          No enquiries yet. New requests from the website contact form will
          appear here.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {items.map((e) => (
            <li key={e.id} className="px-5 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold uppercase ${
                    e.status === "new"
                      ? "bg-rose-100 text-rose-700"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {e.status === "new" ? "New" : "Done"}
                </span>
                <span className="font-display font-bold text-slate-900">{e.name}</span>
                <a href={`tel:${e.phone}`} className="inline-flex items-center gap-1 text-sm font-bold text-teal-700 hover:underline">
                  <Phone className="h-3.5 w-3.5" /> {e.phone}
                </a>
                <span className="ml-auto text-xs text-slate-400">
                  {e.createdAt ? new Date(e.createdAt).toLocaleString("en-IN") : ""}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">
                <span className="font-semibold text-slate-800">Service:</span> {e.service}
              </p>
              {e.message && (
                <p className="mt-1 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
                  {e.message}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/${e.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello ${e.name}, this is Cyber City regarding your enquiry: ${e.service}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Reply on WhatsApp
                </a>
                {e.status === "new" ? (
                  <button onClick={() => setStatus(e, "done")} className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-800">
                    Mark as Done
                  </button>
                ) : (
                  <button onClick={() => setStatus(e, "new")} className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200">
                    Re-open
                  </button>
                )}
                <button onClick={() => remove(e)} className="rounded-lg px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
