import type { Metadata } from "next";
import { ShieldCheck, Award, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CardGrid } from "@/components/layout/CardGrid";

export const metadata: Metadata = {
  title: "The Company | Solidwin Construction",
  description: "About Solidwin Construction: engineering capability, HSEQ compliance, and integrated project delivery.",
};

export default function ConstructionCompanyPage() {
  return (
    <Section
      eyebrow="Solidwin Construction"
      title="The Company"
    >
      <Container>
        <p style={{ color: "var(--color-text-muted)", maxWidth: 680, marginBottom: "var(--space-6)", fontSize: "1.05rem" }}>
          Solidwin Construction delivers residential, commercial, industrial, and turnkey design &amp; build projects with direct access to our own ready-mix concrete plants, precast facilities, and hardware supply chain.
        </p>

        <CardGrid>
          <Card title="Quality & Engineering" linkLabel="Explore Services" href="/divisions/construction">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "var(--color-primary-700)" }}>
              <Award size={18} />
              <strong>Certified Execution</strong>
            </div>
            Structured QA/QC inspections, material testing, and full structural sign-offs at every stage.
          </Card>

          <Card title="Safety First (HSEQ)" linkLabel="View Resources" href="/resources">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "var(--color-primary-700)" }}>
              <ShieldCheck size={18} />
              <strong>Zero-Incident Culture</strong>
            </div>
            Site-wide HSE audits, certified scaffolding, PPE enforcement, and method statements on every project.
          </Card>

          <Card title="Integrated Supply" linkLabel="Contact Team" href="/divisions/construction/contact-us">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "var(--color-primary-700)" }}>
              <Users size={18} />
              <strong>Single-Source Accountability</strong>
            </div>
            Direct integration with Solidwin Ready-Mix, Precast, and Hardware prevents site delays.
          </Card>
        </CardGrid>

        <div style={{ marginTop: "var(--space-7)", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button href="/divisions/construction/contact-us" withArrow>
            Discuss a Project
          </Button>
          <Button href="/divisions/construction/completed-projects" variant="outline" withArrow>
            Completed Projects
          </Button>
        </div>
      </Container>
    </Section>
  );
}
