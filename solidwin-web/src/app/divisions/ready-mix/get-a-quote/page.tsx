import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RfqForm } from "@/features/rfq/RfqForm";

export const metadata: Metadata = {
  title: "Get a Quote | Solidwin Ready-Mix Concrete",
  description: "Request a formal ready-mix concrete quotation with grade, volume, slump, and pump requirements.",
};

export default function ReadyMixQuotePage() {
  return (
    <Section eyebrow="Solidwin Ready-Mix Concrete" title="Get a Concrete Quote">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          Provide your target concrete grade, estimated m³ volume, pour date, and site access details for a fast dispatch quotation.
        </p>
        <RfqForm defaultDivision="ready-mix" />
      </Container>
    </Section>
  );
}
