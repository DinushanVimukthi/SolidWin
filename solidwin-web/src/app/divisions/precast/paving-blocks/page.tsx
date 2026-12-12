import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ProductQuoteGrid } from "@/components/divisions/ProductQuoteGrid";

export const metadata: Metadata = {
  title: "Paving Blocks | Solidwin Precast Concrete",
  description: "Interlocking pavers, rectangular pavers, and decorative concrete paving blocks.",
};

export default function PrecastPavingBlocksPage() {
  return (
    <Section eyebrow="Solidwin Precast Concrete" title="Paving Blocks">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          Proposed product catalogue — confirm specifications and supply with Solidwin.
        </p>

        <ProductQuoteGrid catalogueKey="precastPavingBlocks" />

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
