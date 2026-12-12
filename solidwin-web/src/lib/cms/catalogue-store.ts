"use client";

import { useEffect, useState, useCallback } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import type { CatalogCardItem } from "@/components/divisions/ProductQuoteGrid";

export interface FleetItem {
  id: string;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface CatalogueStoreData {
  hardwareCategories: CatalogCardItem[];
  precastCementBlocks: CatalogCardItem[];
  precastPavingBlocks: CatalogCardItem[];
  precastWellRingsPosts: CatalogCardItem[];
  constructionFleet: FleetItem[];
}

export const DEFAULT_CATALOGUE_DATA: CatalogueStoreData = {
  hardwareCategories: [
    {
      id: "hw-steel-rebar",
      name: "Steel & rebar",
      description: "Building and reinforcement materials",
      division: "Hardware",
      unit: "tons",
      defaultQty: 1,
      image: { src: "/images/hardware/rebar-steel-rods.jpg", alt: "Steel bars and reinforcement rods" },
    },
    {
      id: "hw-paint-accessories",
      name: "Paint & accessories",
      description: "Finishing and coating supplies",
      division: "Hardware",
      unit: "pails",
      defaultQty: 5,
      image: { src: "/images/hardware/nippon-paint-shelves.jpg", alt: "Nippon Paint shelves and coating supplies" },
    },
    {
      id: "hw-power-tools",
      name: "Power tools",
      description: "Tools for construction and trade",
      division: "Hardware",
      unit: "units",
      defaultQty: 1,
      image: { src: "/images/hardware/power-tools-display.jpg", alt: "Power tools display rack" },
    },
    {
      id: "hw-cement-adhesives",
      name: "Cement & adhesives",
      description: "Masonry and installation materials",
      division: "Hardware",
      unit: "bags",
      defaultQty: 20,
      image: { src: "/images/hardware/cement-adhesive-pallets.jpg", alt: "Cement and tile adhesive pallets" },
    },
    {
      id: "hw-door-hardware",
      name: "Door hardware",
      description: "Handles, locks and fittings",
      division: "Hardware",
      unit: "sets",
      defaultQty: 5,
      image: { src: "/images/hardware/door-handles-showcase.jpg", alt: "Door handles and Bellucci locks showcase" },
    },
    {
      id: "hw-electrical-supplies",
      name: "Electrical supplies",
      description: "Conduits and electrical accessories",
      division: "Hardware",
      unit: "lots",
      defaultQty: 1,
      image: { src: "/images/hardware/electrical-supplies-counter.jpg", alt: "Electrical conduits and supplies counter" },
    },
  ],
  precastCementBlocks: [
    {
      id: "pc-hollow-blocks",
      name: "Hollow blocks",
      description: "Dimensions and availability to confirm • Standard 100mm, 150mm & 200mm load-bearing units.",
      division: "Precast Concrete",
      unit: "blocks",
      defaultQty: 500,
      specs: "High-density vibro-compacted hollow masonry units",
      image: { src: "/images/hardware/cement-adhesive-pallets.jpg", alt: "Solidwin Hollow Cement Blocks on pallets" },
    },
    {
      id: "pc-partition-blocks",
      name: "Partition blocks",
      description: "Dimensions and availability to confirm • Lightweight internal non-load-bearing walling.",
      division: "Precast Concrete",
      unit: "blocks",
      defaultQty: 500,
      specs: "100mm precision-molded partition blocks",
      image: { src: "/images/hardware/warehouse-delivery-truck.jpg", alt: "Solidwin Partition Blocks yard supply" },
    },
    {
      id: "pc-solid-blocks",
      name: "Solid blocks",
      description: "Dimensions and availability to confirm • Heavy-duty solid core for structural retaining walls.",
      division: "Precast Concrete",
      unit: "blocks",
      defaultQty: 500,
      specs: "150mm / 200mm high-compressive solid concrete blocks",
      image: { src: "/images/hardware/storefront-signboard-paved.jpg", alt: "Solidwin Solid Concrete Blocks" },
    },
  ],
  precastPavingBlocks: [
    {
      id: "pc-paver-interlocking",
      name: "Interlocking pavers",
      description: "Dimensions and availability to confirm • Heavy-duty driveway & commercial yard pavers.",
      division: "Precast Concrete",
      unit: "m²",
      defaultQty: 100,
      specs: "80mm interlocking pavers • High skid resistance",
      image: { src: "/images/hardware/storefront-signboard-paved.jpg", alt: "Interlocking heavy-duty concrete paving" },
    },
    {
      id: "pc-paver-rectangular",
      name: "Rectangular pavers",
      description: "Dimensions and availability to confirm • Clean modular blocks for walkways and patios.",
      division: "Precast Concrete",
      unit: "m²",
      defaultQty: 50,
      specs: "60mm rectangular modular pavers",
      image: { src: "/images/hardware/hardware-store-exterior-wide.jpg", alt: "Rectangular concrete pavers installation" },
    },
    {
      id: "pc-paver-decorative",
      name: "Decorative pavers",
      description: "Dimensions and availability to confirm • Textured and coloured architectural finishes.",
      division: "Precast Concrete",
      unit: "m²",
      defaultQty: 50,
      specs: "Available in natural grey, charcoal, and terracotta",
      image: { src: "/images/hardware/compactor-rammer.jpg", alt: "Paving base compaction and finishing" },
    },
  ],
  precastWellRingsPosts: [
    {
      id: "pc-well-rings",
      name: "Well rings",
      description: "Dimensions and availability to confirm • Reinforced concrete well and drainage rings.",
      division: "Precast Concrete",
      unit: "rings",
      defaultQty: 10,
      specs: "Steel-reinforced concrete cylinder rings (3ft, 4ft & 5ft)",
      image: { src: "/images/hardware/concrete-transit-mixer.jpg", alt: "Concrete casting and precast well rings" },
    },
    {
      id: "pc-concrete-posts",
      name: "Concrete posts",
      description: "Dimensions and availability to confirm • Straight and cranked-top perimeter fence posts.",
      division: "Precast Concrete",
      unit: "posts",
      defaultQty: 50,
      specs: "6ft, 7ft & 8ft steel-reinforced concrete posts",
      image: { src: "/images/hardware/rebar-coils-and-bending.jpg", alt: "Steel reinforcement for precast concrete posts" },
    },
    {
      id: "pc-custom-requirements",
      name: "Custom requirements",
      description: "Dimensions and availability to confirm • Bespoke precast covers, kerbs, and culverts.",
      division: "Precast Concrete",
      unit: "units",
      defaultQty: 10,
      specs: "Custom molds manufactured to structural drawings",
      image: { src: "/images/hardware/forklift-and-loader.jpg", alt: "Heavy precast handling equipment" },
    },
  ],
  constructionFleet: [
    {
      id: "tm-1",
      title: "Earthmoving & Excavators",
      description: "Forklifts, wheel loaders, and tipper trucks for rapid site clearing, bulk excavation, and aggregate haulage.",
      image: { src: "/images/hardware/forklift-and-loader.jpg", alt: "Forklift and wheel loader fleet" },
    },
    {
      id: "tm-2",
      title: "Compaction & Site Prep",
      description: "Heavy-duty vibratory plate compactors and tamping rammers for sub-base and trench compaction.",
      image: { src: "/images/hardware/compactor-rammer.jpg", alt: "Compactor rammer equipment" },
    },
    {
      id: "tm-3",
      title: "Scaffolding & Access Systems",
      description: "Certified modular scaffolding frames, props, and shoring towers for safe multi-storey construction.",
      image: { src: "/images/hardware/scaffolding-machinery-garage.jpg", alt: "Scaffolding and machinery depot" },
    },
    {
      id: "tm-4",
      title: "Rebar Processing & Bending",
      description: "Automated steel bar cutting and bending stations for accurate structural reinforcement fabrication.",
      image: { src: "/images/hardware/rebar-coils-and-bending.jpg", alt: "Rebar coils and bending yard" },
    },
  ],
};

const STORAGE_KEY = "solidwin_catalogue_cms_v1";
const CATALOGUE_EVENT = "solidwin-catalogue-updated";
const SETTINGS_COLLECTION = "solidwin_settings";
const CATALOGUE_DOC_ID = "catalogue";

function normalizeCatalogue(raw: Partial<CatalogueStoreData> | null | undefined): CatalogueStoreData {
  return {
    hardwareCategories:
      Array.isArray(raw?.hardwareCategories) && raw.hardwareCategories.length > 0
        ? raw.hardwareCategories
        : DEFAULT_CATALOGUE_DATA.hardwareCategories,
    precastCementBlocks:
      Array.isArray(raw?.precastCementBlocks) && raw.precastCementBlocks.length > 0
        ? raw.precastCementBlocks
        : DEFAULT_CATALOGUE_DATA.precastCementBlocks,
    precastPavingBlocks:
      Array.isArray(raw?.precastPavingBlocks) && raw.precastPavingBlocks.length > 0
        ? raw.precastPavingBlocks
        : DEFAULT_CATALOGUE_DATA.precastPavingBlocks,
    precastWellRingsPosts:
      Array.isArray(raw?.precastWellRingsPosts) && raw.precastWellRingsPosts.length > 0
        ? raw.precastWellRingsPosts
        : DEFAULT_CATALOGUE_DATA.precastWellRingsPosts,
    constructionFleet:
      Array.isArray(raw?.constructionFleet) && raw.constructionFleet.length > 0
        ? raw.constructionFleet
        : DEFAULT_CATALOGUE_DATA.constructionFleet,
  };
}

export function readCatalogueLocal(): CatalogueStoreData {
  if (typeof window === "undefined") return DEFAULT_CATALOGUE_DATA;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CATALOGUE_DATA;
    return normalizeCatalogue(JSON.parse(raw));
  } catch {
    return DEFAULT_CATALOGUE_DATA;
  }
}

export async function saveCatalogueData(data: CatalogueStoreData): Promise<CatalogueStoreData> {
  const normalized = normalizeCatalogue(data);
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      window.dispatchEvent(new CustomEvent(CATALOGUE_EVENT, { detail: normalized }));
    } catch {
      // ignore storage errors
    }
  }
  if (db) {
    try {
      await setDoc(doc(db, SETTINGS_COLLECTION, CATALOGUE_DOC_ID), normalized, { merge: true });
    } catch {
      // ignore Firestore network errors when offline
    }
  }
  return normalized;
}

export function useCatalogueStore() {
  const [data, setData] = useState<CatalogueStoreData>(DEFAULT_CATALOGUE_DATA);

  useEffect(() => {
    let active = true;
    setData(readCatalogueLocal());

    if (db) {
      getDoc(doc(db, SETTINGS_COLLECTION, CATALOGUE_DOC_ID))
        .then((snap) => {
          if (!active || !snap.exists()) return;
          const remote = normalizeCatalogue(snap.data() as Partial<CatalogueStoreData>);
          setData(remote);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(remote));
          } catch {
            // ignore
          }
        })
        .catch(() => {
          // ignore
        });
    }

    const handler = () => setData(readCatalogueLocal());
    window.addEventListener(CATALOGUE_EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      active = false;
      window.removeEventListener(CATALOGUE_EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const updateCatalogue = useCallback(async (next: CatalogueStoreData) => {
    const saved = await saveCatalogueData(next);
    setData(saved);
  }, []);

  const resetCatalogue = useCallback(async () => {
    const saved = await saveCatalogueData(DEFAULT_CATALOGUE_DATA);
    setData(saved);
  }, []);

  return { data, updateCatalogue, resetCatalogue };
}
