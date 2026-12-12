import type { Metadata } from "next";
import { CardGrid } from "@/components/layout/CardGrid";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Ongoing Projects | Solidwin Construction",
  description: "Active construction sites and ongoing residential, commercial, and industrial builds by Solidwin.",
};

const ONGOING = [
  {
    id: "og-1",
    title: "Coastal Logistics & Cold Storage Park",
    stage: "Superstructure & MEP (65% Complete)",
    description: "18,000 m² industrial warehousing complex with G35 post-tensioned heavy-duty slabs and steel portal framing.",
    image: { src: "/images/service-industrial.jpg", alt: "Coastal Logistics & Cold Storage Park" },
    href: "/divisions/construction/contact-us",
  },
  {
    id: "og-2",
    title: "Highland Terrace Residences",
    stage: "Finishing & Facade Works (80% Complete)",
    description: "12-unit contemporary townhouse development featuring custom architectural precast and turnkey interior fit-out.",
    image: { src: "/images/service-residential.jpg", alt: "Highland Terrace Residences" },
    href: "/divisions/construction/contact-us",
  },
  {
    id: "og-3",
    title: "Central Commercial Annex",
    stage: "Substructure & Core (40% Complete)",
    description: "6-storey mixed-use commercial office and retail building utilizing GPS-dispatched G30 ready-mix concrete.",
    image: { src: "/images/service-commercial.jpg", alt: "Central Commercial Annex" },
    href: "/divisions/construction/contact-us",
  },
];

export default function OngoingProjectsPage() {
  return (
    <Section eyebrow="Solidwin Construction" title="Ongoing Projects">
      <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
        Active builds currently under execution across our residential, commercial, and industrial engineering teams.
      </p>
      <CardGrid columns={3}>
        {ONGOING.map((p) => (
          <Card key={p.id} title={p.title} image={p.image} href={p.href} linkLabel="Enquire">
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--color-accent-600)", marginBottom: 6 }}>
              {p.stage}
            </div>
            {p.description}
          </Card>
        ))}
      </CardGrid>
      <div style={{ marginTop: "var(--space-7)" }}>
        <Button href="/divisions/construction/completed-projects" variant="outline" withArrow>
          View Completed Projects
        </Button>
      </div>
    </Section>
  );
}
