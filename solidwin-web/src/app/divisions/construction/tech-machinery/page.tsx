import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ConstructionFleetGrid } from "@/components/divisions/ConstructionFleetGrid";

export const metadata: Metadata = {
  title: "Tech & Machinery | Solidwin Construction",
  description: "In-house construction machinery, scaffolding, earthmoving, and compaction equipment fleet.",
};

export default function TechMachineryPage() {
  return (
    <Section eyebrow="Solidwin Construction" title="Tech & Machinery">
      <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
        Our dedicated machinery fleet and steel fabrication yards keep construction schedules predictable and self-reliant.
      </p>
      <ConstructionFleetGrid />
      <div style={{ marginTop: "var(--space-7)" }}>
        <Button href="/divisions/hardware/equipment" variant="outline" withArrow>
          View Equipment Rentals
        </Button>
      </div>
    </Section>
  );
}
