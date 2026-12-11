"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Plus } from "lucide-react";
import { useQuoteBasket, type QuoteBasketItem } from "@/lib/cms/basket-store";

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

interface ProductQuoteGridProps {
  items: readonly CatalogCardItem[];
}

export function ProductQuoteGrid({ items }: ProductQuoteGridProps) {
  const { addItem } = useQuoteBasket();
  const [addedId, setAddedId] = useState<string | null>(null);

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
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
      }}
    >
      {items.map((item) => {
        const isAdded = addedId === item.id;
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

              <div style={{ paddingTop: "var(--space-3)" }}>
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
                    border: isAdded
                      ? "1.5px solid var(--color-success)"
                      : "1.5px solid var(--color-primary-800)",
                    background: isAdded ? "#ecfdf5" : "#ffffff",
                    color: isAdded ? "var(--color-success)" : "var(--color-primary-800)",
                    fontSize: 13.5,
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  {isAdded ? <Check size={14} /> : <Plus size={14} />}
                  <span>{isAdded ? "Added to quote" : "Add to quote"}</span>
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
