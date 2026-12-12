"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Plus } from "lucide-react";
import { toast } from "sonner";
import { useQuoteBasket, type QuoteBasketItem } from "@/lib/cms/basket-store";
import { useCatalogueStore } from "@/lib/cms/catalogue-store";

export interface CatalogCardItem {
  id: string;
  name: string;
  description: string;
  division: QuoteBasketItem["division"];
  unit: string;
  defaultQty?: number;
  specs?: string;
  image?: {
    src: string;
    alt: string;
  };
}

type CatalogueGroupKey =
  | "hardwareCategories"
  | "precastCementBlocks"
  | "precastPavingBlocks"
  | "precastWellRingsPosts";

interface ProductQuoteGridProps {
  items?: readonly CatalogCardItem[];
  catalogueKey?: CatalogueGroupKey;
}

export function ProductQuoteGrid({ items, catalogueKey }: ProductQuoteGridProps) {
  const { items: basketItems, addItem } = useQuoteBasket();
  const { data: catalogueData } = useCatalogueStore();
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const resolvedItems = catalogueKey ? catalogueData[catalogueKey] : (items ?? []);

  const handleAdd = (item: CatalogCardItem) => {
    addItem({
      id: item.id,
      name: item.name,
      division: item.division,
      unit: item.unit,
      quantity: item.defaultQty ?? 1,
      specs: item.specs ?? item.description,
      image: item.image,
    });
    setJustAddedId(item.id);
    toast.success(`${item.name} added to quotation basket`);
    setTimeout(() => setJustAddedId(null), 1200);
  };

  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
      }}
    >
      {resolvedItems.map((item) => {
        const inBasket = basketItems.find((b) => b.id === item.id);
        const isFlashing = justAddedId === item.id;

        return (
          <article
            key={item.id}
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            {item.image && (
              <div style={{ position: "relative", height: 190, background: "var(--color-bg)" }}>
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}

            <div
              style={{
                padding: "var(--space-5)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-2)",
                flex: 1,
              }}
            >
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--color-text)", margin: 0 }}>
                {item.name}
              </h3>
              <p style={{ fontSize: 13.5, color: "var(--color-text-muted)", lineHeight: 1.5, margin: 0, flex: 1 }}>
                {item.description}
              </p>

              <div
                style={{
                  paddingTop: "var(--space-3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="button"
                  onClick={() => handleAdd(item)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    padding: "9px 18px",
                    borderRadius: "var(--radius-pill)",
                    border: isFlashing
                      ? "1.5px solid var(--color-success)"
                      : "1.5px solid var(--color-primary-800)",
                    background: isFlashing ? "#ecfdf5" : "#ffffff",
                    color: isFlashing ? "var(--color-success)" : "var(--color-primary-800)",
                    fontSize: 13.5,
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  <Plus size={14} />
                  <span>{inBasket ? "Add more" : "Add to quote"}</span>
                </button>

                {inBasket && (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--color-success)",
                      background: "#ecfdf5",
                      border: "1px solid #a7f3d0",
                      padding: "4px 10px",
                      borderRadius: "var(--radius-pill)",
                    }}
                  >
                    <Check size={12} />
                    <span>{inBasket.quantity} {inBasket.unit} in basket</span>
                  </span>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
