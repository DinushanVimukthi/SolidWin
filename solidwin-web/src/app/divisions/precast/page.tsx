import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ProductQuoteGrid, type CatalogCardItem } from "@/components/divisions/ProductQuoteGrid";

export const metadata: Metadata = {
  title: "Cement Blocks | Solidwin Precast Concrete",
  description: "Factory-cured hollow, partition, and solid cement blocks for residential and commercial masonry.",
};

const CEMENT_BLOCKS: readonly CatalogCardItem[] = [
  {
    id: "pc-hollow-blocks",
    name: "Hollow blocks",
    description: "Dimensions and availability to confirm • Standard 100mm, 150mm & 200mm load-bearing units.",
    division: "Precast Concrete",
    unit: "blocks",
    defaultQty: 500,
    specs: "High-density vibro-compacted hollow masonry units",
    image: {
      src: "/images/hardware/cement-adhesive-pallets.jpg",
      alt: "Solidwin Hollow Cement Blocks on pallets",
    },
  },
  {
    id: "pc-partition-blocks",
    name: "Partition blocks",
    description: "Dimensions and availability to confirm • Lightweight internal non-load-bearing walling.",
    division: "Precast Concrete",
    unit: "blocks",
    defaultQty: 500,
    specs: "100mm precision-molded partition blocks",
    image: {
      src: "/images/hardware/warehouse-delivery-truck.jpg",
      alt: "Solidwin Partition Blocks yard supply",
    },
  },
  {
    id: "pc-solid-blocks",
    name: "Solid blocks",
    description: "Dimensions and availability to confirm • Heavy-duty solid core for structural retaining walls.",
    division: "Precast Concrete",
    unit: "blocks",
    defaultQty: 500,
    specs: "150mm / 200mm high-compressive solid concrete blocks",
    image: {
      src: "/images/hardware/storefront-signboard-paved.jpg",
      alt: "Solidwin Solid Concrete Blocks",
    },
  },
];

export default function PrecastCementBlocksPage() {
  return (
    <Section eyebrow="Solidwin Precast Concrete" title="Cement Blocks">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          Proposed product catalogue — confirm specifications and supply with Solidwin.
        </p>

        <ProductQuoteGrid items={CEMENT_BLOCKS} />

        <div style={{ marginTop: "var(--space-7)", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button href="/divisions/precast/bulk-orders" withArrow>
            Request Bulk Order
          </Button>
          <Button href="/divisions/precast/paving-blocks" variant="outline" withArrow>
            View Paving Blocks
          </Button>
        </div>
      </Container>
    </Section>
  );
}
