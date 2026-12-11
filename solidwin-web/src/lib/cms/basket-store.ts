"use client";

import { useEffect, useState, useCallback } from "react";

export interface QuoteBasketItem {
  id: string;
  name: string;
  division: "Hardware" | "Ready-Mix Concrete" | "Precast Concrete" | "Construction";
  category?: string;
  unit: string;
  quantity: number;
  specs?: string;
  image?: {
    src: string;
    alt: string;
  };
}

export function getDivisionFallbackImage(division: QuoteBasketItem["division"]): {
  src: string;
  alt: string;
} {
  switch (division) {
    case "Ready-Mix Concrete":
      return {
        src: "/images/hardware/concrete-transit-mixer.jpg",
        alt: "Solidwin Ready-Mix Concrete",
      };
    case "Precast Concrete":
      return {
        src: "/images/hardware/cement-adhesive-pallets.jpg",
        alt: "Solidwin Precast Concrete",
      };
    case "Construction":
      return {
        src: "/images/hero-construction.jpg",
        alt: "Solidwin Construction Services",
      };
    case "Hardware":
    default:
      return {
        src: "/images/hardware/hardware-aisle-supplies.jpg",
        alt: "Solidwin Hardware Supplies",
      };
  }
}

const BASKET_KEY = "solidwin_quote_basket_v1";
const BASKET_EVENT = "solidwin-basket-updated";

export function readBasket(): QuoteBasketItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(BASKET_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeBasket(items: QuoteBasketItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(BASKET_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(BASKET_EVENT, { detail: items }));
  } catch {
    // ignore storage errors
  }
}

export function addToQuoteBasket(item: QuoteBasketItem): QuoteBasketItem[] {
  const current = readBasket();
  const existing = current.find((i) => i.id === item.id);
  const itemWithImage: QuoteBasketItem = {
    ...item,
    image: item.image ?? getDivisionFallbackImage(item.division),
  };
  const next = existing
    ? current.map((i) =>
        i.id === item.id
          ? {
              ...i,
              quantity: i.quantity + item.quantity,
              image: i.image ?? itemWithImage.image,
            }
          : i
      )
    : [...current, itemWithImage];
  writeBasket(next);
  return next;
}

export function useQuoteBasket() {
  const [items, setItems] = useState<QuoteBasketItem[]>([]);

  useEffect(() => {
    setItems(readBasket());
    const handler = (e: Event) => {
      const custom = e as CustomEvent<QuoteBasketItem[]>;
      setItems(Array.isArray(custom.detail) ? custom.detail : readBasket());
    };
    window.addEventListener(BASKET_EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(BASKET_EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const addItem = useCallback((item: QuoteBasketItem) => {
    setItems(addToQuoteBasket(item));
  }, []);

  const updateQty = useCallback((id: string, quantity: number) => {
    const next = readBasket().map((i) =>
      i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
    );
    writeBasket(next);
    setItems(next);
  }, []);

  const removeItem = useCallback((id: string) => {
    const next = readBasket().filter((i) => i.id !== id);
    writeBasket(next);
    setItems(next);
  }, []);

  const clearBasket = useCallback(() => {
    writeBasket([]);
    setItems([]);
  }, []);

  return {
    items,
    count: items.length,
    addItem,
    updateQty,
    removeItem,
    clearBasket,
  };
}
