import type { Notice, PriceItem, Service, SiteSettings } from "@/db/schema";

/**
 * Built-in Cyber City content.
 * - Shown automatically when no database is connected.
 * - Loaded into the database the first time it is empty (then editable in /admin).
 * Service list = the shop signboard + the original Google Site.
 */

export const DEFAULT_SETTINGS: SiteSettings = {
  id: 1,
  businessName: "Cyber City",
  tagline: "Internet Cafe & Online Services",
  heroTitle: "Government forms, exams, ID cards & printing — all at one counter",
  heroSubtitle:
    "Passport, PAN, PSC, SSC, UPSC, entrance & university forms, land tax, RTO services, bill payments and A3/A4 colour digital laser printing. Walk in or message us on WhatsApp.",
  aboutText:
    "Cyber City is your trusted Internet Cafe & Online Services centre at Haji Building, Plaza Jn., Fort Road, Kannur. We help students, job seekers, families and businesses complete government applications, exam forms, certificate downloads, ID card work, printing and online payments — accurately, affordably and usually the same day.",
  phone: "+91 90611 15503",
  whatsapp: "919061115503",
  email: "cybercityknr@gmail.com",
  address: "Haji Building, Plaza Jn., Fort Road, Kannur-670001",
  mapQuery: "Haji Building, Plaza Junction, Fort Road, Kannur, Kerala 670001",
  openTime: "09:00",
  closeTime: "21:00",
  workingDays: "Monday – Saturday",
  holidayNote: "Sunday: 10:00 AM – 2:00 PM (printing & urgent services)",
  announcement:
    "Entrance, PSC & scholarship applications open — bring your documents, we fill and verify everything in one visit.",
  updatedAt: null,
};

type SeedService = Omit<Service, "id" | "createdAt">;

const GOV = "Government & Exams";
const IDS = "Documents & ID Cards";
const PAY = "Payments & Forms";
const PRT = "Printing, Scan & Studio";

let extraOrder = 19;

/** order 1–18 = the signboard Quick Access tiles (in signboard order). */
function svc(
  order: number | null,
  category: string,
  title: string,
  icon: string,
  price: string,
  description: string,
  documents: string[],
): SeedService {
  return {
    title,
    description,
    documents: documents.join("\n"),
    category,
    icon,
    price,
    popular: order !== null,
    active: true,
    sortOrder: order ?? ++extraOrder,
  };
}

export const SEED_SERVICES: SeedService[] = [
  /* ---------- Signboard services (Quick Access) ---------- */
  svc(1, IDS, "Passport", "Globe", "From ₹300",
    "Fresh passport and renewal applications, appointment booking and a complete document checklist.",
    ["Aadhaar card", "Date-of-birth proof (SSLC book or birth certificate)", "Address proof", "Old passport (for renewal)", "Mobile number and email ID"]),
  svc(2, IDS, "PAN Card", "CreditCard", "From ₹250",
    "New PAN applications, corrections and reprints with document verification.",
    ["Aadhaar card", "Aadhaar-linked mobile number", "Passport-size photo and signature", "Date-of-birth proof (if needed)"]),
  svc(3, GOV, "PSC Applications", "FileText", "From ₹100",
    "Kerala PSC one-time registration, profile updates and notification applications with correct photo and category details.",
    ["Aadhaar card", "Educational qualification certificates", "Recent passport-size photo", "Community / NCL certificate (if applicable)", "PSC profile ID and password (if already registered)"]),
  svc(4, GOV, "SSC Applications", "ClipboardList", "From ₹100",
    "Staff Selection Commission one-time registration and exam applications — CGL, CHSL, MTS, GD and more.",
    ["Aadhaar card", "10th / 12th / degree certificates", "Photo and signature", "Mobile number and email ID", "Existing SSC registration ID (if any)"]),
  svc(5, GOV, "UPSC & Bank Exams", "Landmark", "From ₹150",
    "UPSC, banking (IBPS, SBI), railway and other competitive exam forms — filled and verified before submission.",
    ["Aadhaar card", "Degree or provisional certificate", "Photo, signature, thumb impression and handwritten declaration (for bank exams)", "Category certificate (if applicable)", "Mobile number and email ID"]),
  svc(6, GOV, "Entrance Exams", "GraduationCap", "From ₹100",
    "NEET, JEE, KEAM, CUET, CUSAT, IISER and other entrance applications with photo/signature resizing and fee payment.",
    ["Aadhaar card", "Plus Two / SSLC mark list", "Passport-size photo and signature (soft copy if you have it)", "Caste / income / EWS certificate (if applicable)", "Active mobile number and email ID"]),
  svc(7, GOV, "NIOS Registration", "BookOpen", "From ₹150",
    "NIOS admission and re-registration for secondary and senior secondary — fee payment included.",
    ["Previous mark list / transfer certificate", "Aadhaar card", "Age proof (SSLC or birth certificate)", "Photo and signature", "Address proof"]),
  svc(8, GOV, "University Admission", "GraduationCap", "From ₹150",
    "IGNOU, Sree Narayana Guru Open University, Kannur University, CUSAT and other UG / PG admission forms.",
    ["Plus Two / degree mark list", "Transfer and conduct certificate", "Aadhaar card", "Photo and signature", "Reservation / category certificate (if applicable)"]),
  svc(9, GOV, "Exam Registration", "PenLine", "From ₹50",
    "University, board and entrance exam registration, hall-ticket downloads and exam-fee payment.",
    ["Register number / roll number", "Previous mark list or hall ticket", "Aadhaar or other photo ID", "Photo (if the form needs one)"]),
  svc(10, GOV, "Land Tax", "Receipt", "From ₹30",
    "Online land tax (karam) payment for properties across Kerala with instant receipt.",
    ["Village, taluk and survey / thandaper number", "Owner name", "Previous tax receipt (if available)"]),
  svc(11, GOV, "Building Tax", "Home", "From ₹30",
    "Building tax and property-related online payments with printed receipts.",
    ["Panchayat / municipality name", "Building number or assessment number", "Owner name", "Previous receipt (if available)"]),
  svc(12, IDS, "RTO Services", "CarFront", "From ₹150",
    "RC transfer, duplicate RC, hypothecation removal, challans and other Parivahan vehicle services.",
    ["RC book", "Aadhaar card", "Insurance copy and PUC certificate", "Mobile number linked with the RC (for OTP)", "Sale agreement / forms 29 & 30 (for ownership transfer)"]),
  svc(13, PAY, "Utility Bill Payments", "Wallet", "From ₹20",
    "Electricity (KSEB), water, phone, broadband, DTH and other bills paid online with instant receipt.",
    ["Consumer number or a copy of the bill", "Mobile number", "Amount to be paid"]),
  svc(14, IDS, "Licence (Learner / New)", "Car", "From ₹150",
    "Learner's licence, new permanent licence and duplicate licence applications via Parivahan.",
    ["Aadhaar card", "Passport-size photo and signature", "Age proof", "Address proof", "Learner's licence (for the permanent licence)"]),
  svc(15, IDS, "Aadhaar PVC Card Printing", "Layers", "₹100 / card",
    "ATM-card-size PVC printing of Aadhaar — also PAN, voter ID, RC, licence and health cards.",
    ["Aadhaar number or e-Aadhaar PDF", "Aadhaar-linked mobile number (for OTP)", "For other cards: the original card, PDF or card number"]),
  svc(16, GOV, "E-Ration Card", "ClipboardList", "From ₹100",
    "New ration card applications, member addition / removal, corrections and e-ration card download.",
    ["Aadhaar card of all members", "Passport-size photos (as needed)", "Address proof", "Existing ration card (for corrections)", "Mobile number"]),
  svc(17, GOV, "Voter ID", "BadgeCheck", "From ₹50",
    "New voter registration, address change, corrections and duplicate EPIC applications.",
    ["Aadhaar card", "Passport-size photo", "Age proof (SSLC or birth certificate)", "Address proof", "Existing EPIC number (for correction / duplicate)"]),
  svc(18, IDS, "Driving Licence Renewal", "Car", "From ₹150",
    "Driving licence renewal, address change and updates through the Parivahan portal.",
    ["Old driving licence", "Aadhaar card", "Passport-size photo", "Medical certificate (age 40+ or transport licence)", "Address proof (if address changed)"]),

  /* ---------- More Government & Exams services ---------- */
  svc(null, GOV, "Scholarship Applications", "Award", "From ₹100",
    "Central and state scholarship applications and renewals — NSP, e-Grantz, minority and merit scholarships.",
    ["Aadhaar card", "Bank passbook (Aadhaar-linked)", "Income and caste certificates", "Previous year mark list", "Admission / fee receipt"]),
  svc(null, GOV, "Education Loan (PM-Vidyalaxmi)", "PiggyBank", "From ₹150",
    "PM-Vidyalaxmi portal registration and education loan application assistance for students.",
    ["Admission letter", "Aadhaar and PAN (student and parent)", "Parent income proof", "Course fee structure", "Bank passbook"]),
  svc(null, GOV, "e-District Certificates", "ScrollText", "From ₹80",
    "Income, caste, community, nativity, residence and other e-District certificate applications and downloads.",
    ["Aadhaar card", "Ration card", "Ward / village details", "Previous application number (if any)"]),
  svc(null, GOV, "UDYAM Registration", "Building2", "₹299",
    "Udyam / MSME registration for new businesses, shops and self-employed professionals.",
    ["Owner's Aadhaar card", "PAN card", "Bank account details", "Business address and activity details", "Aadhaar-linked mobile number"]),
  svc(null, GOV, "E-Shram Registration", "Users", "₹50",
    "E-Shram card registration for unorganised-sector workers with instant card download.",
    ["Aadhaar card", "Aadhaar-linked mobile number", "Bank passbook", "Nominee details"]),
  svc(null, GOV, "E-Health Kerala (UHID)", "HeartPulse", "₹50",
    "E-Health Kerala UHID registration and health ID card services.",
    ["Aadhaar card", "Mobile number", "Address proof"]),
  svc(null, GOV, "Government Scheme Assistance", "Landmark", "From ₹50",
    "Applications for state and central welfare schemes, pensions and subsidies.",
    ["Aadhaar card", "Ration card", "Income certificate", "Bank passbook"]),
  svc(null, GOV, "DigiLocker Downloads", "Download", "₹30",
    "DigiLocker account setup and verified document downloads — mark lists, certificates, RC, licence.",
    ["Aadhaar number", "Aadhaar-linked mobile number (for OTP)", "Details of the document needed"]),

  /* ---------- More Documents & ID services ---------- */
  svc(null, IDS, "E-Aadhaar Download & Update", "Fingerprint", "From ₹40",
    "Aadhaar download and mobile / address update guidance.",
    ["Aadhaar number or enrolment ID", "Aadhaar-linked mobile number", "Proof documents (for name / address updates)"]),
  svc(null, IDS, "PCC / Police Verification", "ShieldCheck", "From ₹150",
    "Police Clearance Certificate and police verification form filling for jobs and visas.",
    ["Aadhaar card", "Passport copy (for PCC)", "Address proof", "Passport-size photo"]),

  /* ---------- More Payments & Forms ---------- */
  svc(null, PAY, "Online Payments & Challans", "Banknote", "From ₹20",
    "Exam fees, application fees, RTO challans and other online payments with instant receipt.",
    ["Application / challan / reference number", "Amount to be paid", "Candidate name and mobile number"]),
  svc(null, PAY, "Online Form Filling", "PenLine", "From ₹50",
    "Accurate form filling for government services, exams, jobs and admissions — checked twice before submission.",
    ["Name of the form or website link", "Photo and signature", "Relevant certificates", "Mobile number and email ID"]),
  svc(null, PAY, "Ticket & Recharge Services", "Banknote", "From ₹20",
    "Train / bus ticket booking assistance, mobile & DTH recharges and FASTag services.",
    ["Passenger names, ages and ID (for tickets)", "Travel date and route", "Mobile / DTH / FASTag number (for recharge)"]),

  /* ---------- Printing, Scan & Studio ---------- */
  svc(null, PRT, "A3 / A4 Colour Laser Printing", "Printer", "From ₹10 / page",
    "Sharp A3 and A4 colour digital laser printing for projects, reports, certificates, posters and brochures.",
    ["Your file on a pen drive — or send PDF / JPG on WhatsApp", "Paper size and number of copies", "Single or double-sided"]),
  svc(null, PRT, "B/W Printing & Xerox", "Copy", "From ₹2 / page",
    "Fast black & white printing and photocopying — single copies or bulk.",
    ["Original or soft copy", "Number of copies"]),
  svc(null, PRT, "Scanning (up to A3)", "ScanLine", "From ₹10 / page",
    "Clear scanning up to A3 size — documents, books and certificates, delivered as PDF / JPG.",
    ["Original documents or books", "Pen drive or WhatsApp number to receive the files"]),
  svc(null, PRT, "Passport Photos & Editing", "Camera", "₹100 / 8 copies",
    "Instant passport-size photos, background change, restoration and resizing for online applications.",
    ["Your photo (or we take one at the shop)", "Required size / background colour"]),
  svc(null, PRT, "Photo Printing", "Image", "From ₹30",
    "Glossy photo prints in all standard sizes from your phone or pen drive.",
    ["Photos on phone or pen drive", "Print size and number of copies"]),
  svc(null, PRT, "Resume / CV Creation", "Briefcase", "From ₹150",
    "Professional resume and CV design with printing — for freshers and experienced candidates.",
    ["Your education and work details", "Passport-size photo", "Job role you are applying for"]),
  svc(null, PRT, "Lamination & Binding", "Stamp", "From ₹30",
    "Document lamination, spiral binding and project finishing.",
    ["Documents or project pages to finish", "Cover / binding type"]),
];

type SeedNotice = Omit<Notice, "id" | "createdAt">;

export const SEED_NOTICES: SeedNotice[] = [
  {
    title: "Entrance exam applications — fill early, avoid the last-day rush",
    body: "NEET, JEE, KEAM and CUET windows are open. Bring your photo, signature and certificates — we fill, verify and pay the fee in one visit.",
    linkUrl: "",
    badge: "Deadline",
    pinned: true,
    active: true,
  },
  {
    title: "A3/A4 colour digital laser printing available",
    body: "Project reports, charts, certificates and posters printed in rich colour, plus A3 xerox and scanning. Bulk orders welcome.",
    linkUrl: "",
    badge: "New",
    pinned: false,
    active: true,
  },
  {
    title: "Send your files on WhatsApp — collect without waiting",
    body: "Send your PDF or photos on WhatsApp 9061115503 and we will keep your prints ready.",
    linkUrl: "",
    badge: "Tip",
    pinned: false,
    active: true,
  },
  {
    title: "Scholarship renewals — check your last date",
    body: "Carry your previous-year scholarship ID and bank passbook. We check eligibility and complete renewals for NSP and state schemes.",
    linkUrl: "",
    badge: "Info",
    pinned: false,
    active: true,
  },
];

type SeedPrice = Omit<PriceItem, "id" | "createdAt">;

export const SEED_PRICING: SeedPrice[] = [
  { item: "Black & White Print (A4)", details: "Per page, 75 GSM and above", price: "₹2", active: true, sortOrder: 1 },
  { item: "Colour Laser Print (A4)", details: "Per page", price: "₹10", active: true, sortOrder: 2 },
  { item: "Colour Print (12\" × 18\")", details: "Per sheet — posters, charts, certificates", price: "₹60", active: true, sortOrder: 3 },
  { item: "Xerox (A4)", details: "Per page", price: "₹2", active: true, sortOrder: 4 },
  { item: "Xerox / Print (A3)", details: "Per page", price: "₹5", active: true, sortOrder: 5 },
  { item: "Scanning", details: "Per page — PDF/JPG to pen drive or WhatsApp", price: "₹10", active: true, sortOrder: 6 },
  { item: "Aadhaar PVC Card Printing", details: "ATM-card size — Aadhaar, PAN, RC, licence", price: "₹100", active: true, sortOrder: 7 },
  { item: "Passport-size Photos", details: "8 copies, instant", price: "₹100", active: true, sortOrder: 8 },
  { item: "Photo Editing", details: "Background change / resizing per photo", price: "₹50", active: true, sortOrder: 9 },
  { item: "Lamination (A4)", details: "Per sheet", price: "₹40", active: true, sortOrder: 10 },
  { item: "Online Form Filling", details: "Per application (service charge)", price: "From ₹50", active: true, sortOrder: 11 },
  { item: "Resume / CV", details: "Design + 2 colour prints", price: "₹150", active: true, sortOrder: 12 },
];
