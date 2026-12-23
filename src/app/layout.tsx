import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#062b7a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Cyber City — Internet Cafe & Online Services | Fort Road, Kannur",
    template: "%s | Cyber City Kannur",
  },
  description:
    "Cyber City Internet Cafe & Online Services, Haji Building, Plaza Jn., Fort Road, Kannur-670001. Call/WhatsApp +91 90611 15503 — Passport, PAN, PSC, SSC, UPSC, entrance & university forms, e-District certificates, Aadhaar PVC cards, land tax, RTO services and A3/A4 colour digital laser printing.",
  keywords: [
    "internet cafe Kannur",
    "online services Kannur",
    "Cyber City Kannur",
    "Fort Road Kannur",
    "PSC application",
    "passport Kannur",
    "Aadhaar PVC card",
    "A3 colour laser printing",
  ],
  openGraph: {
    title: "Cyber City — Internet Cafe & Online Services, Kannur",
    description:
      "Government forms, exams, certificates, ID cards, bill payments and A3/A4 colour laser printing — all under one roof on Fort Road, Kannur.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="bg-canvas font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
