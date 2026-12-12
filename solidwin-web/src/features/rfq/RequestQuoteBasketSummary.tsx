"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getDivisionFallbackImage, useQuoteBasket } from "@/lib/cms/basket-store";

export function RequestQuoteBasketSummary() {
  const { items, updateQty, removeItem } = useQuoteBasket();

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        marginBottom: "var(--space-7)",
        alignItems: "start",
      }}
    >
      {/* Left: Selected Items */}
      <div
        style={{
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-md)",
          padding: "var(--space-5)",
          boxShadow: "var(--shadow-sm)",
          gridColumn: "span 1",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--color-text)", margin: 0 }}>
            Selected items
          </h2>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--color-text-muted)" }}>
            Quantity
          </span>
        </div>

        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {items.map((item, idx) => {
            const img = item.image ?? getDivisionFallbackImage(item.division);
            return (
              <li
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  padding: "12px 0",
                  borderBottom: idx < items.length - 1 ? "1px solid var(--color-border)" : "none",
                  flexWrap: "wrap",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 180 }}>
                  <div
                    style={{
                      position: "relative",
                      width: 56,
                      height: 44,
                      borderRadius: 6,
                      overflow: "hidden",
                      border: "1px solid var(--color-border)",
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt || item.name}
                      fill
                      sizes="56px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "var(--color-text)" }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                      Pricing on request • {item.division}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 6,
                      border: "1px solid var(--color-border)",
                      background: "var(--color-bg)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <Minus size={12} />
                  </button>
                  <span style={{ minWidth: 52, textAlign: "center", fontSize: 13, fontWeight: 600 }}>
                    {item.quantity} {item.unit}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 6,
                      border: "1px solid var(--color-border)",
                      background: "var(--color-bg)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    style={{
                      padding: 4,
                      border: "none",
                      background: "transparent",
                      color: "var(--color-text-muted)",
                      cursor: "pointer",
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <div style={{ paddingTop: 14 }}>
          <Link
            href="/divisions"
            style={{
              display: "inline-block",
              padding: "8px 16px",
              borderRadius: "var(--radius-pill)",
              border: "1.5px solid var(--color-primary-800)",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--color-primary-800)",
            }}
          >
            Continue browsing
          </Link>
        </div>
      </div>

      {/* Right: Quotation Summary */}
      <div
        style={{
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-md)",
          padding: "var(--space-5)",
          boxShadow: "var(--shadow-sm)",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--color-text)", margin: 0 }}>
          Quotation summary
        </h2>
        <div style={{ fontSize: 13.5, color: "var(--color-text-muted)" }}>
          {items.length} product {items.length === 1 ? "line" : "lines"}
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)" }}>
            Pricing and delivery
          </div>
          <div style={{ fontSize: 13, color: "var(--color-text-muted)", marginTop: 2 }}>
            Confirmed by the Solidwin team.
          </div>
        </div>
        <div style={{ paddingTop: 4 }}>
          <Button href="#quote-details-form" withArrow>
            Proceed to quotation
          </Button>
        </div>
        <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
          No online payment required.
        </div>
      </div>
    </div>
  );
}
