import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RfqForm } from "@/features/rfq/RfqForm";

export const metadata: Metadata = {
  title: "Contact Construction | Solidwin Construction",
  description: "Discuss residential, commercial, industrial, or turnkey design & build requirements with Solidwin Construction.",
};

export default function ConstructionContactPage() {
  return (
    <Section
      eyebrow="Solidwin Construction"
      title="Contact our construction team"
    >
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 620 }}>
          Share your project scope, site location, and target timeline. Our engineering team will review your requirements and respond promptly.
        </p>
        <RfqForm defaultDivision="construction" />
      </Container>
    </Section>
  );
}
