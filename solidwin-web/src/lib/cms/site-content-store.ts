"use client";

import { useEffect, useState, useCallback } from "react";

export interface HeroSlideConfig {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  image: string;
  alt: string;
}

export interface HomeDivisionCardConfig {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}

export interface SiteContentConfig {
  heroSlides: HeroSlideConfig[];
  divisionCards: HomeDivisionCardConfig[];
}

export const DEFAULT_HERO_SLIDES: HeroSlideConfig[] = [
  {
    id: "01",
    eyebrow: "FEATURED PROJECT / 01",
    title: "Building spaces for tomorrow.",
    subtitle: "Explore our latest project stories.",
    ctaLabel: "Read article",
    href: "/projects/modern-residence-apex",
    image: "/images/service-residential.jpg",
    alt: "Modern residential villa project built by Solidwin",
  },
  {
    id: "02",
    eyebrow: "FEATURED PROJECT / 02",
    title: "Engineering commercial landmarks.",
    subtitle: "Structural precision and turnkey delivery at scale.",
    ctaLabel: "Read article",
    href: "/projects/metro-tower-commercial",
    image: "/images/service-commercial.jpg",
    alt: "Metro Plaza commercial headquarters building",
  },
  {
    id: "03",
    eyebrow: "FEATURED DIVISION / 03",
    title: "Certified Ready-Mix & Precast.",
    subtitle: "High-strength concrete grades and blocks delivered on schedule.",
    ctaLabel: "Explore grades",
    href: "/divisions/ready-mix",
    image: "/images/hardware/concrete-transit-mixer.jpg",
    alt: "Solidwin Ready-Mix Concrete transit mixer fleet",
  },
];

export const DEFAULT_DIVISION_CARDS: HomeDivisionCardConfig[] = [
  {
    id: "hardware",
    title: "Hardware",
    description: "Explore our division",
    image: "/images/hardware/hardware-aisle-supplies.jpg",
    alt: "Solidwin Hardware store supplies",
    href: "/divisions/hardware",
  },
  {
    id: "construction",
    title: "Construction",
    description: "Explore our division",
    image: "/images/hero-construction.jpg",
    alt: "Solidwin Construction engineers on site",
    href: "/divisions/construction",
  },
  {
    id: "ready-mix",
    title: "Ready-Mix Concrete",
    description: "Explore our division",
    image: "/images/hardware/concrete-transit-mixer.jpg",
    alt: "Solidwin Ready-Mix Concrete mixer truck",
    href: "/divisions/ready-mix",
  },
  {
    id: "precast",
    title: "Precast Concrete",
    description: "Explore our division",
    image: "/images/hardware/cement-adhesive-pallets.jpg",
    alt: "Solidwin Precast Concrete blocks and materials",
    href: "/divisions/precast",
  },
];

export const DEFAULT_SITE_CONTENT: SiteContentConfig = {
  heroSlides: DEFAULT_HERO_SLIDES,
  divisionCards: DEFAULT_DIVISION_CARDS,
};

const CONTENT_STORAGE_KEY = "solidwin_site_content_v1";
const CONTENT_EVENT = "solidwin-site-content-updated";

export function readSiteContent(): SiteContentConfig {
  if (typeof window === "undefined") return DEFAULT_SITE_CONTENT;
  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONTENT;
    const parsed = JSON.parse(raw);
    return {
      heroSlides:
        Array.isArray(parsed?.heroSlides) && parsed.heroSlides.length > 0
          ? parsed.heroSlides
          : DEFAULT_HERO_SLIDES,
      divisionCards:
        Array.isArray(parsed?.divisionCards) && parsed.divisionCards.length > 0
          ? parsed.divisionCards
          : DEFAULT_DIVISION_CARDS,
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export function writeSiteContent(config: SiteContentConfig): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(config));
    window.dispatchEvent(new CustomEvent(CONTENT_EVENT, { detail: config }));
  } catch {
    // ignore
  }
}

export function useSiteContent() {
  const [content, setContent] = useState<SiteContentConfig>(DEFAULT_SITE_CONTENT);

  useEffect(() => {
    setContent(readSiteContent());
    const handler = () => setContent(readSiteContent());
    window.addEventListener(CONTENT_EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(CONTENT_EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const updateContent = useCallback((next: SiteContentConfig) => {
    writeSiteContent(next);
    setContent(next);
  }, []);

  const resetContent = useCallback(() => {
    writeSiteContent(DEFAULT_SITE_CONTENT);
    setContent(DEFAULT_SITE_CONTENT);
  }, []);

  return { content, updateContent, resetContent };
}
