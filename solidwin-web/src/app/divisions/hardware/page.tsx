import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ProductQuoteGrid, type CatalogCardItem } from "@/components/divisions/ProductQuoteGrid";
import { HardwareGallery } from "@/features/hardware/HardwareGallery";

export const metadata: Metadata = {
  title: "Products | Solidwin Hardware",
  description:
    "Browse Solidwin Hardware product categories — steel & rebar, paint & accessories, power tools, cement, door hardware, and electrical supplies.",
};

const HARDWARE_CATEGORIES: readonly CatalogCardItem[] = [
  {
    id: "hw-steel-rebar",
    name: "Steel & rebar",
    description: "Building and reinforcement materials",
    division: "Hardware",
    unit: "tons",
    defaultQty: 1,
    image: {
      src: "/images/hardware/rebar-steel-rods.jpg",
      alt: "Steel bars and reinforcement rods",
    },
  },
  {
    id: "hw-paint-accessories",
    name: "Paint & accessories",
    description: "Finishing and coating supplies",
    division: "Hardware",
    unit: "pails",
    defaultQty: 5,
    image: {
      src: "/images/hardware/nippon-paint-shelves.jpg",
      alt: "Nippon Paint shelves and coating supplies",
    },
  },
  {
    id: "hw-power-tools",
    name: "Power tools",
    description: "Tools for construction and trade",
    division: "Hardware",
    unit: "units",
    defaultQty: 1,
    image: {
      src: "/images/hardware/power-tools-display.jpg",
      alt: "Power tools display rack",
    },
  },
  {
    id: "hw-cement-adhesives",
    name: "Cement & adhesives",
    description: "Masonry and installation materials",
    division: "Hardware",
    unit: "bags",
    defaultQty: 20,
    image: {
      src: "/images/hardware/cement-adhesive-pallets.jpg",
      alt: "Cement and tile adhesive pallets",
    },
  },
  {
    id: "hw-door-hardware",
    name: "Door hardware",
    description: "Handles, locks and fittings",
    division: "Hardware",
    unit: "sets",
    defaultQty: 5,
    image: {
      src: "/images/hardware/door-handles-showcase.jpg",
      alt: "Door handles and Bellucci locks showcase",
    },
  },
  {
    id: "hw-electrical-supplies",
    name: "Electrical supplies",
    description: "Conduits and electrical accessories",
    division: "Hardware",
    unit: "lots",
    defaultQty: 1,
    image: {
      src: "/images/hardware/electrical-supplies-counter.jpg",
      alt: "Electrical conduits and supplies counter",
    },
  },
];

export default function HardwareProductsPage() {
  return (
    <>
      <Section eyebrow="Solidwin Hardware" title="Products">
        <Container>
          <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 620 }}>
            Browse product categories and add items to your quotation.
          </p>

          <ProductQuoteGrid items={HARDWARE_CATEGORIES} />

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
