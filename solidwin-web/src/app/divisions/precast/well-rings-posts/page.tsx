import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ProductQuoteGrid } from "@/components/divisions/ProductQuoteGrid";

export const metadata: Metadata = {
  title: "Well Rings & Posts | Solidwin Precast Concrete",
  description: "Reinforced concrete well rings, concrete posts, and custom precast concrete elements.",
};

export default function PrecastWellRingsPostsPage() {
  return (
    <Section eyebrow="Solidwin Precast Concrete" title="Well Rings & Posts">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          Proposed product catalogue — confirm specifications and supply with Solidwin.
        </p>

        <ProductQuoteGrid catalogueKey="precastWellRingsPosts" />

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
