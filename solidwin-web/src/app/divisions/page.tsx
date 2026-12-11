import type { Metadata } from "next";
import { CardGrid } from "@/components/layout/CardGrid";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Our Business Divisions",
  description: "Integrated solutions across Solidwin Hardware, Construction, Ready-Mix Concrete, and Precast Concrete.",
};

const divisionsList = [
  {
    id: "hardware",
    title: "Solidwin Hardware",
    description: "Steel & rebar, paint & accessories, power tools, cement, door hardware, and electrical supplies.",
    image: { src: "/images/hardware/hardware-aisle-supplies.jpg", alt: "Solidwin Hardware Store" },
    href: "/divisions/hardware",
  },
  {
    id: "construction",
    title: "Solidwin Construction",
    description: "Residential, commercial, industrial, and turnkey design & build construction solutions.",
    image: { src: "/images/hero-construction.jpg", alt: "Solidwin Construction Site" },
    href: "/divisions/construction",
  },
  {
    id: "ready-mix",
    title: "Solidwin Ready-Mix Concrete",
    description: "Certified G15–G35 concrete grades, volume calculator, quality standards, and scheduled fleet delivery.",
    image: { src: "/images/hardware/concrete-transit-mixer.jpg", alt: "Solidwin Ready-Mix Concrete Transit Mixer" },
    href: "/divisions/ready-mix",
  },
  {
    id: "precast",
    title: "Solidwin Precast Concrete",
    description: "Paving blocks, cement blocks, well rings & fence posts, and bulk supply for projects.",
    image: { src: "/images/hardware/cement-adhesive-pallets.jpg", alt: "Solidwin Precast Concrete Yard" },
    href: "/divisions/precast",
  },
];

export default function DivisionsIndexPage() {
  return (
    <Section
      eyebrow="Business Divisions"
      title="Our business divisions"
    >
      <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
        Integrated solutions across construction and building materials. Select a division to open its dedicated portal and product/service catalogue.
      </p>
      <CardGrid>
        {divisionsList.map((div) => (
          <Card
            key={div.id}
            title={div.title}
            image={div.image}
            href={div.href}
            linkLabel="Explore division"
          >
            {div.description}
          </Card>
        ))}
      </CardGrid>
    </Section>
  );
}
