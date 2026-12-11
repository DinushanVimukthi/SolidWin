import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RfqForm } from "@/features/rfq/RfqForm";

export const metadata: Metadata = {
  title: "Bulk Orders | Solidwin Precast Concrete",
  description: "Schedule truckload and palletized bulk deliveries of cement blocks, paving blocks, and precast elements.",
};

export default function PrecastBulkOrdersPage() {
  return (
    <Section eyebrow="Solidwin Precast Concrete" title="Bulk Orders & Contractor Supply">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          Submit your project block schedule, paver area (m²), or precast ring quantities for volume pricing and crane-truck delivery.
        </p>
        <RfqForm defaultDivision="hardware" />
      </Container>
    </Section>
  );
}
