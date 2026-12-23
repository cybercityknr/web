import type { Metadata } from "next";
import { isAdmin } from "@/lib/auth";
import {
  getEnquiries,
  getNotices,
  getPricing,
  getServices,
  getSettings,
  isDatabaseUp,
} from "@/lib/data";
import LoginForm from "./LoginForm";
import AdminDashboard from "./AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Update Panel — Cyber City",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!(await isAdmin())) {
    return <LoginForm />;
  }

  const [settings, services, notices, pricing, enquiries] = await Promise.all([
    getSettings(),
    getServices(false),
    getNotices(false),
    getPricing(false),
    getEnquiries(),
  ]);

  return (
    <AdminDashboard
      initialSettings={settings}
      initialServices={services}
      initialNotices={notices}
      initialPricing={pricing}
      initialEnquiries={enquiries}
      databaseUp={isDatabaseUp()}
    />
  );
}
