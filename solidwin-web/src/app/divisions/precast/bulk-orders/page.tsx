import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RfqForm } from "@/features/rfq/RfqForm";
import { RequestQuoteBasketSummary } from "@/features/rfq/RequestQuoteBasketSummary";
import { HowCanWeHelpCard } from "@/components/contact/HowCanWeHelpCard";

export const metadata: Metadata = {
  title: "Bulk Orders | Solidwin Precast Concrete",
  description: "Review selected precast products and request a bulk supply quotation.",
};

export default function PrecastBulkOrdersPage() {
  return (
    <Section
      eyebrow="Solidwin Precast Concrete"
      title="Request a Quote"
      description="Review selected products and quantities before sending your request."
    >
      <Container>
        <RequestQuoteBasketSummary />

        <div id="quote-details-form" style={{ marginBottom: "var(--space-5)" }}>
          <h2 style={{ fontSize: "var(--text-xl)", fontWeight: 700, color: "var(--color-text)", margin: "0 0 6px" }}>
            Your contact &amp; delivery details
          </h2>
          <p style={{ fontSize: 14, color: "var(--color-text-muted)", margin: 0 }}>
            Tell us what you need. Our team will review your request.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gap: "var(--space-6)",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            alignItems: "start",
          }}
        >
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              padding: "var(--space-6)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <RfqForm defaultDivision="hardware" />
          </div>

          <HowCanWeHelpCard />
        </div>
      </Container>
    </Section>
  );
}
