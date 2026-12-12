"use client";

import { useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

export interface FaqKnowledgeItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export const DEFAULT_FAQ_ITEMS: FaqKnowledgeItem[] = [
  {
    id: "faq-delivery-radius",
    topic: "Concrete Delivery Radius",
    question: "What is the delivery radius for ready-mix concrete?",
    answer:
      "We service 3 concentric radial zones from our central batching plant: Zone 1 (up to 15 km express), Zone 2 (15–30 km standard), and Zone 3 (30–45 km with certified retarder mix).",
  },
  {
    id: "faq-block-breakage",
    topic: "Block Breakage & Calculations",
    question: "How does the block calculator factor breakage?",
    answer:
      "The Solidwin Brick/Block Calculator accounts for standard mortar joints and adds a rounded-up 5% wastage allowance per standard engineering estimates.",
  },
  {
    id: "faq-pump-dispatch",
    topic: "Pump Truck Dispatch",
    question: "Can concrete pump trucks be booked with ready-mix orders?",
    answer:
      "Yes, 32m and 42m boom pump trucks can be scheduled directly during volume reservation. Site clearance and access roads must be verified by staff prior to dispatch.",
  },
  {
    id: "faq-boq-uploads",
    topic: "Attachment BOQ Uploads",
    question: "What file formats and sizes are supported for tender submissions?",
    answer:
      "Architectural drawings and BOQ spreadsheets in PDF, DWG, PNG, JPG, and XLSX formats up to 25 MB are accepted via direct private object storage.",
  },
];

const FAQ_STORAGE_KEY = "solidwin_faq_cms_v1";
const FAQ_SYNC_EVENT = "solidwin:faq-cms-updated";

function getStoredFaqs(): FaqKnowledgeItem[] {
  if (typeof window === "undefined") return DEFAULT_FAQ_ITEMS;
  try {
    const raw = window.localStorage.getItem(FAQ_STORAGE_KEY);
    if (!raw) return DEFAULT_FAQ_ITEMS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // ignore storage errors
  }
  return DEFAULT_FAQ_ITEMS;
}

export function saveLocalFaqs(items: FaqKnowledgeItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(FAQ_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(FAQ_SYNC_EVENT));
  } catch {
    // ignore storage errors
  }
}

export async function saveFaqsToFirestore(items: FaqKnowledgeItem[]): Promise<void> {
  saveLocalFaqs(items);
  if (!db) return;
  try {
    await setDoc(doc(db, "solidwin_settings", "faqs"), {
      items,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.warn("Could not persist FAQ items to Firestore:", err);
    throw err;
  }
}

export function useFaqStore() {
  const [items, setItems] = useState<FaqKnowledgeItem[]>(DEFAULT_FAQ_ITEMS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setItems(getStoredFaqs());
    setLoaded(true);

    if (db) {
      getDoc(doc(db, "solidwin_settings", "faqs"))
        .then((snap) => {
          if (snap.exists() && Array.isArray(snap.data()?.items)) {
            const remote = snap.data().items as FaqKnowledgeItem[];
            setItems(remote);
            saveLocalFaqs(remote);
          }
        })
        .catch(() => {
          // ignore network / permission issues, localStorage fallback remains active
        });
    }

    const handleSync = () => setItems(getStoredFaqs());
    window.addEventListener(FAQ_SYNC_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener(FAQ_SYNC_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const updateFaqs = async (next: FaqKnowledgeItem[]) => {
    setItems(next);
    await saveFaqsToFirestore(next);
  };

  const resetFaqs = async () => {
    setItems(DEFAULT_FAQ_ITEMS);
    await saveFaqsToFirestore(DEFAULT_FAQ_ITEMS);
  };

  return { items, loaded, updateFaqs, resetFaqs };
}
