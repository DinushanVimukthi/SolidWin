import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ConcreteVolumeCalculator } from "@/features/calculators/ConcreteVolumeCalculator";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Volume Calculator | Solidwin Ready-Mix Concrete",
  description: "Calculate concrete volume in m³ for slabs, columns, and stairs with optional wastage allowance.",
};

export default function VolumeCalculatorPage() {
  return (
    <Section eyebrow="Solidwin Ready-Mix Concrete" title="Volume Calculator">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
          Estimate concrete volume from your project dimensions. Supports rectangular slabs, circular columns, and stairs with optional 5% site wastage.
        </p>

        <ConcreteVolumeCalculator />

        <div style={{ marginTop: "var(--space-7)", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button href="/divisions/ready-mix/get-a-quote" withArrow>
            Proceed to Quote
          </Button>
          <Button href="/divisions/ready-mix" variant="outline" withArrow>
            Compare Concrete Grades
          </Button>
        </div>
      </Container>
    </Section>
  );
}
