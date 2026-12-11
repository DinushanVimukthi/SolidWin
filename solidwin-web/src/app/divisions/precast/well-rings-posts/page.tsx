import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ProductQuoteGrid, type CatalogCardItem } from "@/components/divisions/ProductQuoteGrid";

export const metadata: Metadata = {
  title: "Well Rings & Posts | Solidwin Precast Concrete",
  description: "Reinforced concrete well rings, culvert pipes, and boundary fence posts.",
};

const WELL_RINGS_POSTS: readonly CatalogCardItem[] = [
  {
    id: "pc-well-rings",
    name: "Reinforced Concrete Well Rings",
    description: "Vibration-cast well rings with tongue-and-groove joints in 3ft, 4ft, and 5ft diameters.",
    division: "Precast Concrete",
    unit: "rings",
    defaultQty: 10,
    specs: "Steel-reinforced concrete cylinder rings",
    image: {
      src: "/images/hardware/concrete-transit-mixer.jpg",
      alt: "Concrete casting and precast operations",
    },
  },
  {
    id: "pc-culvert-rings",
    name: "Drainage & Culvert Rings",
    description: "Heavy-duty precast concrete rings and covers for soakage pits and storm drainage.",
    division: "Precast Concrete",
    unit: "units",
    defaultQty: 10,
    specs: "Available with reinforced manhole slab covers",
    image: {
      src: "/images/hardware/forklift-and-loader.jpg",
      alt: "Heavy precast handling equipment",
    },
  },
  {
    id: "pc-fence-posts",
    name: "Precast Concrete Fence Posts",
    description: "Straight and cranked-top steel-reinforced concrete posts for perimeter and estate fencing.",
    division: "Precast Concrete",
    unit: "posts",
    defaultQty: 50,
    specs: "6ft, 7ft & 8ft lengths • Pre-drilled wire holes",
    image: {
      src: "/images/hardware/rebar-coils-and-bending.jpg",
      alt: "Steel reinforcement for precast fence posts",
    },
  },
];

export default function PrecastWellRingsPostsPage() {
  return (
    <Section eyebrow="Solidwin Precast Concrete" title="Well Rings & Posts">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          Steel-reinforced precast well rings, drainage culverts, and perimeter fence posts cured for long-term durability.
        </p>

        <ProductQuoteGrid items={WELL_RINGS_POSTS} />

        <div style={{ marginTop: "var(--space-7)", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button href="/divisions/precast/bulk-orders" withArrow>
            Request Bulk Quote
          </Button>
          <Button href="/divisions/precast" variant="outline" withArrow>
            View Cement Blocks
          </Button>
        </div>
      </Container>
    </Section>
  );
}
