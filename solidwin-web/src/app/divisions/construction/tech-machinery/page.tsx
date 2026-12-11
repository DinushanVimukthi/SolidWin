import type { Metadata } from "next";
import { CardGrid } from "@/components/layout/CardGrid";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Tech & Machinery | Solidwin Construction",
  description: "In-house construction machinery, scaffolding, earthmoving, and compaction equipment fleet.",
};

const FLEET = [
  {
    id: "tm-1",
    title: "Earthmoving & Excavators",
    description: "Forklifts, wheel loaders, and tipper trucks for rapid site clearing, bulk excavation, and aggregate haulage.",
    image: { src: "/images/hardware/forklift-and-loader.jpg", alt: "Forklift and wheel loader fleet" },
  },
  {
    id: "tm-2",
    title: "Compaction & Site Prep",
    description: "Heavy-duty vibratory plate compactors and tamping rammers for sub-base and trench compaction.",
    image: { src: "/images/hardware/compactor-rammer.jpg", alt: "Compactor rammer equipment" },
  },
  {
    id: "tm-3",
    title: "Scaffolding & Access Systems",
    description: "Certified modular scaffolding frames, props, and shoring towers for safe multi-storey construction.",
    image: { src: "/images/hardware/scaffolding-machinery-garage.jpg", alt: "Scaffolding and machinery depot" },
  },
  {
    id: "tm-4",
    title: "Rebar Processing & Bending",
    description: "Automated steel bar cutting and bending stations for accurate structural reinforcement fabrication.",
    image: { src: "/images/hardware/rebar-coils-and-bending.jpg", alt: "Rebar coils and bending yard" },
  },
];

export default function TechMachineryPage() {
  return (
    <Section eyebrow="Solidwin Construction" title="Tech & Machinery">
      <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
        Our dedicated machinery fleet and steel fabrication yards keep construction schedules predictable and self-reliant.
      </p>
      <CardGrid>
        {FLEET.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            image={item.image}
            href="/divisions/construction/contact-us"
            linkLabel="Request Fleet Availability"
          >
            {item.description}
          </Card>
        ))}
      </CardGrid>
      <div style={{ marginTop: "var(--space-7)" }}>
        <Button href="/divisions/hardware/equipment" variant="outline" withArrow>
          View Equipment Rentals
        </Button>
      </div>
    </Section>
  );
}
