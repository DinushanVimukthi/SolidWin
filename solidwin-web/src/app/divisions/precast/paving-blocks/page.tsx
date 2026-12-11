import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ProductQuoteGrid, type CatalogCardItem } from "@/components/divisions/ProductQuoteGrid";

export const metadata: Metadata = {
  title: "Paving Blocks | Solidwin Precast Concrete",
  description: "Interlocking driveway, walkway, and heavy-duty industrial concrete paving blocks.",
};

const PAVING_BLOCKS: readonly CatalogCardItem[] = [
  {
    id: "pc-paver-zigzag",
    name: "Zigzag / Uni-Paver 80mm",
    description: "Heavy-duty interlocking pavers engineered for commercial yards, driveways, and loading bays.",
    division: "Precast Concrete",
    unit: "m²",
    defaultQty: 100,
    specs: "80mm thickness • High skid resistance",
    image: {
      src: "/images/hardware/storefront-signboard-paved.jpg",
      alt: "Interlocking heavy-duty concrete paving",
    },
  },
  {
    id: "pc-paver-hex",
    name: "Hexagonal & Cobble Pavers",
    description: "Architectural interlocking pavers in natural grey, charcoal, and terracotta finishes.",
    division: "Precast Concrete",
    unit: "m²",
    defaultQty: 50,
    specs: "60mm thickness • Residential & landscape walkways",
    image: {
      src: "/images/hardware/hardware-store-exterior-wide.jpg",
      alt: "Paved courtyard and architectural cobble pavers",
    },
  },
  {
    id: "pc-paver-kerb",
    name: "Precast Road Kerbstones",
    description: "Precision-cast concrete kerbs and edge restraints for roads, parking lots, and paved areas.",
    division: "Precast Concrete",
    unit: "units",
    defaultQty: 100,
    specs: "Standard highway & landscaped profiles",
    image: {
      src: "/images/hardware/compactor-rammer.jpg",
      alt: "Road kerbstone and base compaction",
    },
  },
];

export default function PrecastPavingBlocksPage() {
  return (
    <Section eyebrow="Solidwin Precast Concrete" title="Paving Blocks">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          High-strength interlocking concrete pavers for driveways, pedestrian plazas, and heavy-duty industrial hardscaping.
        </p>

        <ProductQuoteGrid items={PAVING_BLOCKS} />

        <div style={{ marginTop: "var(--space-7)", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button href="/divisions/precast/bulk-orders" withArrow>
            Request Bulk Supply
          </Button>
          <Button href="/divisions/precast/well-rings-posts" variant="outline" withArrow>
            Well Rings &amp; Posts
          </Button>
        </div>
      </Container>
    </Section>
  );
}
