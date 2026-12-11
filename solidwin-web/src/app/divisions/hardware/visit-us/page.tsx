import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Visit Us | Solidwin Hardware",
  description: "Visit Solidwin Hardware & Trade Center in Kosgama for trade counter pickup, paint mixing, and bulk yard loading.",
};

export default function HardwareVisitUsPage() {
  const { hardwareBranch } = siteConfig;

  return (
    <Section eyebrow="Solidwin Hardware" title="Visit Us">
      <Container>
        <div
          style={{
            display: "grid",
            gap: "var(--space-6)",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            alignItems: "stretch",
          }}
        >
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              padding: "var(--space-6)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-4)",
            }}
          >
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--color-primary-800)", margin: 0 }}>
              {hardwareBranch.name}
            </h2>

            <div style={{ display: "flex", gap: 10, alignItems: "flex-start", color: "var(--color-text-muted)" }}>
              <MapPin size={18} style={{ flexShrink: 0, marginTop: 2, color: "var(--color-primary-700)" }} />
              <span>{hardwareBranch.address}</span>
            </div>

            <div style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--color-text-muted)" }}>
              <Phone size={18} style={{ flexShrink: 0, color: "var(--color-primary-700)" }} />
              <span>
                Trade Counter: <strong>{hardwareBranch.phone}</strong> • Hotline: <strong>{hardwareBranch.hotline}</strong>
              </span>
            </div>

            <div style={{ display: "flex", gap: 10, alignItems: "flex-start", color: "var(--color-text-muted)" }}>
              <Clock size={18} style={{ flexShrink: 0, marginTop: 2, color: "var(--color-primary-700)" }} />
              <span>Monday – Saturday: 07:30 AM – 06:30 PM</span>
            </div>

            <div style={{ paddingTop: "var(--space-3)", display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Button href="/divisions/hardware/order-quote" withArrow>
                Request Pickup / Delivery
              </Button>
              <Button href={`tel:${siteConfig.tradeCounterPhoneRaw}`} variant="outline">
                Call Trade Counter
              </Button>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              minHeight: 280,
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
              border: "1px solid var(--color-border)",
            }}
          >
            <Image
              src="/images/hardware/storefront-signboard-paved.jpg"
              alt="Solidwin Hardware Trade Center storefront"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
