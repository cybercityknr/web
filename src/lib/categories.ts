/** Look & wording for each service category (client- and server-safe). */
export const CATEGORY_INFO: Record<string, { icon: string; blurb: string }> = {
  "Government & Exams": {
    icon: "Landmark",
    blurb: "Exam forms, admissions, certificates, taxes & schemes",
  },
  "Documents & ID Cards": {
    icon: "CreditCard",
    blurb: "Passport, PAN, Aadhaar, licence & vehicle services",
  },
  "Printing, Scan & Studio": {
    icon: "Printer",
    blurb: "A3/A4 colour laser printing, xerox, scan & photos",
  },
  "Payments & Forms": {
    icon: "Wallet",
    blurb: "Bills, challans, tickets & online form filling",
  },
};

export function categoryInfo(name: string): { icon: string; blurb: string } {
  return (
    CATEGORY_INFO[name] ?? {
      icon: "FileText",
      blurb: "Walk in — we will help you at the counter",
    }
  );
}

/** Rotating tile colours taken from the Cyber City logo. */
export const TILE_TONES = [
  "bg-blue-50 text-brand",
  "bg-red-50 text-accent",
  "bg-sky-50 text-sky-700",
];
