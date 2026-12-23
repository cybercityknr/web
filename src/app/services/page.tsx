import type { Metadata } from "next";
import { LayoutGrid } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHeader from "@/components/PageHeader";
import ServiceBrowser from "@/components/ServiceBrowser";
import { getServices, getSettings } from "@/lib/data";
import { whatsappLink } from "@/lib/data-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Services",
  description:
    "Every service at Cyber City, Kannur — Passport, PAN, PSC, SSC, UPSC, entrance & university forms, land tax, RTO, Aadhaar PVC cards, bill payments and A3/A4 colour printing. Search by name and see the documents to bring.",
};

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; cat?: string }>;
}) {
  const sp = await searchParams;
  const [settings, services] = await Promise.all([getSettings(), getServices(true)]);

  const categories = [...new Set(services.map((s) => s.category))];
  const initialCategory = sp.cat && categories.includes(sp.cat) ? sp.cat : "All";

  const items = services.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.description,
    documents: s.documents,
    category: s.category,
    icon: s.icon,
    price: s.price,
    popular: s.popular,
  }));

  return (
    <SiteShell>
      <PageHeader
        icon={LayoutGrid}
        title="All Services"
        subtitle="Search or browse. Tap any service to see the price and the documents to bring."
      />
      <ServiceBrowser
        services={items}
        initialQuery={sp.q ?? ""}
        initialCategory={initialCategory}
        waHref={whatsappLink(settings, "Hello Cyber City, I need help with a service that is not listed.")}
      />
    </SiteShell>
  );
}
