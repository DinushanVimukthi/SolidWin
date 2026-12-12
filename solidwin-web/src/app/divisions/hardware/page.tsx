import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ProductQuoteGrid } from "@/components/divisions/ProductQuoteGrid";
import { HardwareGallery } from "@/features/hardware/HardwareGallery";

export const metadata: Metadata = {
  title: "Products | Solidwin Hardware",
  description:
    "Browse Solidwin Hardware product categories — steel & rebar, paint & accessories, power tools, cement, door hardware, and electrical supplies.",
};

export default function HardwareProductsPage() {
  return (
    <>
      <Section eyebrow="Solidwin Hardware" title="Products">
        <Container>
          <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 620 }}>
            Browse product categories and add items to your quotation.
          </p>

          <ProductQuoteGrid catalogueKey="hardwareCategories" />

          <div style={{ marginTop: "var(--space-7)", display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button href="/divisions/hardware/order-quote" withArrow>
              Order / Request Quote
            </Button>
            <Button href="/divisions/hardware/equipment" variant="outline" withArrow>
              Equipment Rentals
            </Button>
            <Button href="/divisions/hardware/visit-us" variant="outline" withArrow>
              Visit Trade Center
            </Button>
          </div>
        </Container>
      </Section>

      <Section id="hardware-gallery" eyebrow="Showroom & Yard" title="Inside Solidwin Hardware">
        <Container>
          <HardwareGallery />
        </Container>
      </Section>
    </>
  );
}
