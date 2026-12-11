"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, ShoppingBag, Plus, Minus } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { getDivisionFallbackImage, useQuoteBasket } from "@/lib/cms/basket-store";

export default function QuotationBasketPage() {
  const { items, updateQty, removeItem, clearBasket } = useQuoteBasket();

  const summaryParam = encodeURIComponent(
    items.map((i) => `${i.quantity} ${i.unit} of ${i.name} (${i.division})`).join("; ")
  );

  return (
    <Section eyebrow="Quotation Basket" title="Selected items for quotation">
      <Container>
        {items.length === 0 ? (
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              padding: "48px 24px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            <ShoppingBag size={40} color="var(--color-primary-700)" />
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--color-text)" }}>
              Your quotation basket is empty
            </h2>
            <p style={{ color: "var(--color-text-muted)", maxWidth: 440, fontSize: 14 }}>
              Browse Solidwin Hardware, Ready-Mix Concrete grades, or Precast Concrete blocks and click &ldquo;Add to quote&rdquo; to build a unified RFQ.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
              <Button href="/divisions/hardware">Browse Hardware</Button>
              <Button href="/divisions/ready-mix" variant="outline">
                Concrete Grades
              </Button>
              <Button href="/divisions/precast" variant="outline">
                Precast Blocks
              </Button>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <ul
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              {items.map((item, idx) => {
                const img = item.image ?? getDivisionFallbackImage(item.division);
                return (
                  <li
                    key={item.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                      padding: "14px 20px",
                      borderBottom: idx < items.length - 1 ? "1px solid var(--color-border)" : "none",
                      flexWrap: "wrap",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 16, flex: 1, minWidth: 240 }}>
                      <div
                        style={{
                          position: "relative",
                          width: 72,
                          height: 72,
                          borderRadius: "var(--radius-sm)",
                          overflow: "hidden",
                          border: "1px solid var(--color-border)",
                          background: "var(--color-bg)",
                          flexShrink: 0,
                        }}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt || item.name}
                          fill
                          sizes="72px"
                          style={{ objectFit: "cover" }}
                        />
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <span
                          style={{
                            display: "inline-block",
                            fontSize: 11,
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.04em",
                            color: "var(--color-primary-700)",
                            marginBottom: 3,
                          }}
                        >
                          {item.division}
                        </span>
                        <div style={{ fontWeight: 700, fontSize: 15.5, color: "var(--color-text)" }}>
                          {item.name}
                        </div>
                        {item.specs && (
                          <div style={{ fontSize: 13, color: "var(--color-text-muted)", marginTop: 2 }}>
                            {item.specs}
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 6,
                          border: "1px solid var(--color-border)",
                          background: "var(--color-bg)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ minWidth: 68, textAlign: "center", fontWeight: 600, fontSize: 14 }}>
                        {item.quantity} {item.unit}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 6,
                          border: "1px solid var(--color-border)",
                          background: "var(--color-bg)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Plus size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        style={{
                          marginLeft: 8,
                          padding: 7,
                          borderRadius: 6,
                          border: "1px solid var(--color-border)",
                          background: "transparent",
                          color: "var(--color-danger)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <button
                type="button"
                onClick={clearBasket}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--color-text-muted)",
                  fontSize: 13.5,
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                Clear basket ({items.length} {items.length === 1 ? "item" : "items"})
              </button>

              <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
                <Link
                  href="/divisions"
                  style={{ fontSize: 14, fontWeight: 600, color: "var(--color-primary-800)" }}
                >
                  Continue browsing
                </Link>
                <Button href={`/request-quote?items=${summaryParam}`} withArrow>
                  Proceed to Request Quote
                </Button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
