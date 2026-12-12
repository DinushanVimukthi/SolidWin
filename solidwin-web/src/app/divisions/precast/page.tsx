import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ProductQuoteGrid } from "@/components/divisions/ProductQuoteGrid";

export const metadata: Metadata = {
  title: "Cement Blocks | Solidwin Precast Concrete",
  description: "Factory-cured hollow, partition, and solid cement blocks for residential and commercial masonry.",
};

export default function PrecastCementBlocksPage() {
  return (
    <Section eyebrow="Solidwin Precast Concrete" title="Cement Blocks">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          Proposed product catalogue — confirm specifications and supply with Solidwin.
        </p>

        <ProductQuoteGrid catalogueKey="precastCementBlocks" />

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
