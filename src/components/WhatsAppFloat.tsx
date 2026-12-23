import { MessageCircle } from "lucide-react";

/** Floating one-tap WhatsApp button (sits above the phone tab bar). */
export default function WhatsAppFloat({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="no-print fixed right-4 bottom-20 z-50 inline-flex items-center gap-2 rounded-full bg-[#1faa59] py-3 pr-3.5 pl-3.5 font-bold text-white shadow-xl shadow-emerald-900/25 ring-4 ring-white transition hover:bg-[#188a49] sm:pr-5 lg:right-6 lg:bottom-6"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden text-sm sm:inline">Chat with us</span>
    </a>
  );
}
