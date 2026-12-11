export interface NavItem {
  label: string;
  href: string;
}

export type DivisionId = "construction" | "ready-mix" | "hardware" | "precast";

export interface BusinessDivisionConfig {
  id: DivisionId;
  eyebrow: string;
  name: string;
  shortName: string;
  basePath: string;
  quoteHref: string;
  subNav: readonly NavItem[];
}

export const siteConfig = {
  name: "Solidwin",
  tagline: "Building stronger spaces",
  description:
    "Solidwin delivers construction services, ready-mix concrete, hardware supply, and precast concrete products.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+18005557654",
  tradeCounterPhone: "036 225 0660",
  tradeCounterPhoneRaw: "+94362250660",
  hardwareBranch: {
    name: "Solidwin Hardware & Trade Center",
    address: "No. 237/1, Kahawa, Kosgama (High Level Road)",
    phone: "036 225 0660",
    hotline: "077 727 2272",
  },
  batchingPlant: {
    name: "Solidwin Central Batching Plant",
    address: "Plot 88, Heavy Industrial Zone, Coastal Highway",
    coordinates: "24.8607° N, 67.0011° E",
    lat: 24.8607,
    lng: 67.0011,
    zones: [
      { km: 15, label: "Zone 1 (Express)", transitMin: 45, description: "Within 15 km: Rapid express pour, optimal hydration" },
      { km: 30, label: "Zone 2 (Standard)", transitMin: 70, description: "15–30 km: Standard transit with slump monitoring" },
      { km: 45, label: "Zone 3 (Extended)", transitMin: 90, description: "30–45 km: Extended dispatch (retarder admixture recommended)" },
    ],
  },
} as const;

export const primaryNav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Divisions", href: "/divisions" },
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export const businessDivisions: readonly BusinessDivisionConfig[] = [
  {
    id: "construction",
    eyebrow: "SOLIDWIN",
    name: "CONSTRUCTION",
    shortName: "Solidwin Construction",
    basePath: "/divisions/construction",
    quoteHref: "/divisions/construction/contact-us",
    subNav: [
      { label: "The Company", href: "/divisions/construction/the-company" },
      { label: "Services", href: "/divisions/construction" },
      { label: "Ongoing Projects", href: "/divisions/construction/ongoing-projects" },
      { label: "Completed Projects", href: "/divisions/construction/completed-projects" },
      { label: "Tech & Machinery", href: "/divisions/construction/tech-machinery" },
      { label: "Contact Us", href: "/divisions/construction/contact-us" },
    ],
  },
  {
    id: "ready-mix",
    eyebrow: "SOLIDWIN",
    name: "READY-MIX CONCRETE",
    shortName: "Solidwin Ready-Mix Concrete",
    basePath: "/divisions/ready-mix",
    quoteHref: "/divisions/ready-mix/get-a-quote",
    subNav: [
      { label: "Concrete Grades", href: "/divisions/ready-mix" },
      { label: "Quality & Standards", href: "/divisions/ready-mix/quality-standards" },
      { label: "Volume Calculator", href: "/divisions/ready-mix/volume-calculator" },
      { label: "Delivery", href: "/divisions/ready-mix/delivery" },
      { label: "Get a Quote", href: "/divisions/ready-mix/get-a-quote" },
    ],
  },
  {
    id: "hardware",
    eyebrow: "SOLIDWIN",
    name: "HARDWARE",
    shortName: "Solidwin Hardware",
    basePath: "/divisions/hardware",
    quoteHref: "/divisions/hardware/order-quote",
    subNav: [
      { label: "Products", href: "/divisions/hardware" },
      { label: "Order / Quote", href: "/divisions/hardware/order-quote" },
      { label: "Visit Us", href: "/divisions/hardware/visit-us" },
    ],
  },
  {
    id: "precast",
    eyebrow: "SOLIDWIN",
    name: "PRECAST CONCRETE",
    shortName: "Solidwin Precast Concrete",
    basePath: "/divisions/precast",
    quoteHref: "/divisions/precast/bulk-orders",
    subNav: [
      { label: "Paving Blocks", href: "/divisions/precast/paving-blocks" },
      { label: "Cement Blocks", href: "/divisions/precast" },
      { label: "Well Rings & Posts", href: "/divisions/precast/well-rings-posts" },
      { label: "Bulk Orders", href: "/divisions/precast/bulk-orders" },
      { label: "Contact Us", href: "/divisions/precast/contact-us" },
    ],
  },
];

export function detectActiveDivision(pathname?: string | null): BusinessDivisionConfig | null {
  if (!pathname) return null;
  for (const div of businessDivisions) {
    if (pathname === div.basePath || pathname.startsWith(`${div.basePath}/`)) {
      return div;
    }
  }
  return null;
}

export const divisionNav: readonly NavItem[] = [
  { label: "Solidwin Construction", href: "/divisions/construction" },
  { label: "Solidwin Ready-Mix Concrete", href: "/divisions/ready-mix" },
  { label: "Solidwin Hardware", href: "/divisions/hardware" },
  { label: "Solidwin Precast Concrete", href: "/divisions/precast" },
];

export const exploreNav: readonly NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Projects & Gallery", href: "/projects" },
  { label: "Resources & HSEQ", href: "/resources" },
  { label: "Contact & Locations", href: "/contact" },
];

export const quoteHref = "/request-quote";
