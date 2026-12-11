import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ConcreteGradesTable } from "@/features/ready-mix/ConcreteGradesTable";

export const metadata: Metadata = {
  title: "Concrete Grades | Solidwin Ready-Mix Concrete",
  description:
    "Select certified G15–G35 ready-mix concrete grades based on your structural engineer's specification.",
};

export default function ReadyMixPage() {
  return (
    <Section
      eyebrow="Solidwin Ready-Mix Concrete"
      title="Concrete Grades"
    >
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 620 }}>
          Select a mix based on your engineer&apos;s specification. Add grades directly to your quotation basket or use our volume calculator.
        </p>

        <ConcreteGradesTable />

        <div style={{ marginTop: "var(--space-7)", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button href="/divisions/ready-mix/volume-calculator" withArrow>
            Open Volume Calculator
          </Button>
          <Button href="/divisions/ready-mix/get-a-quote" variant="outline" withArrow>
            Get a Concrete Quote
          </Button>
        </div>
      </Container>
    </Section>
  );
}
