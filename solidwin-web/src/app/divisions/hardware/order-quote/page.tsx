import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { RfqForm } from "@/features/rfq/RfqForm";

export const metadata: Metadata = {
  title: "Order / Quote | Solidwin Hardware",
  description: "Submit a bill of quantities or hardware supply order for trade counter pickup or site delivery.",
};

export default function HardwareOrderQuotePage() {
  return (
    <Section eyebrow="Solidwin Hardware" title="Order / Quote">
      <Container>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: "var(--space-6)" }}>
          <p style={{ color: "var(--color-text-muted)", maxWidth: 620, margin: 0 }}>
            Submit your material list, steel tonnage, or equipment rental request. Need to review items you added from the catalogue?
          </p>
          <Button href="/quotation-basket" variant="outline" size="sm" withArrow>
            Open Quotation Basket
          </Button>
        </div>
        <RfqForm defaultDivision="hardware" />
      </Container>
    </Section>
  );
}
