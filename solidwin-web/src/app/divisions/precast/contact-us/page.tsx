import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RfqForm } from "@/features/rfq/RfqForm";

export const metadata: Metadata = {
  title: "Contact Precast | Solidwin Precast Concrete",
  description: "Contact the Solidwin Precast Concrete division for specifications, testing certificates, and dispatch scheduling.",
};

export default function PrecastContactPage() {
  return (
    <Section eyebrow="Solidwin Precast Concrete" title="Contact Precast Division">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          Need custom precast dimensions, compressive test reports, or scheduled deliveries? Reach out to our precast team below.
        </p>
        <RfqForm defaultDivision="hardware" />
      </Container>
    </Section>
  );
}
