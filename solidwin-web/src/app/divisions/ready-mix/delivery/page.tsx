import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PlantCoverageMap } from "@/features/maps/PlantCoverageMap";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Delivery & Fleet Coverage | Solidwin Ready-Mix Concrete",
  description: "GPS-tracked transit mixer dispatch zones, transit times, and pump truck scheduling.",
};

export default function ReadyMixDeliveryPage() {
  return (
    <Section eyebrow="Solidwin Ready-Mix Concrete" title="Delivery & Fleet Coverage">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          Our GPS-tracked transit mixer fleet operates from the Solidwin Central Batching Plant with express, standard, and extended pour scheduling.
        </p>

        <PlantCoverageMap />

        <div style={{ marginTop: "var(--space-7)", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button href="/divisions/ready-mix/get-a-quote" withArrow>
            Schedule a Pour
          </Button>
          <Button href="/divisions/ready-mix" variant="outline" withArrow>
            View Concrete Grades
          </Button>
        </div>
      </Container>
    </Section>
  );
}
