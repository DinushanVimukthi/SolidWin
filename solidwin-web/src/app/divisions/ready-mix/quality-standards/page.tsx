import type { Metadata } from "next";
import { ShieldCheck, FlaskConical, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { CardGrid } from "@/components/layout/CardGrid";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Accordion } from "@/components/ui/Accordion";
import { READY_MIX_FAQS } from "@/data/readyMix";

export const metadata: Metadata = {
  title: "Quality & Standards | Solidwin Ready-Mix Concrete",
  description: "Computerized batching, 7/28-day compressive cube testing, and slump verification for every pour.",
};

export default function QualityStandardsPage() {
  return (
    <>
      <Section eyebrow="Solidwin Ready-Mix Concrete" title="Quality & Standards">
        <Container>
          <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 660 }}>
            Every batch leaves our automated plant with moisture-compensated mix proportions, calibrated weighbridge tickets, and certified laboratory verification.
          </p>

          <CardGrid>
            <Card title="Automated Batching" href="/divisions/ready-mix/get-a-quote" linkLabel="Request Mix Design">
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "var(--color-primary-700)" }}>
                <CheckCircle2 size={18} />
                <strong>Digital Weighing Tolerance</strong>
              </div>
              Computerized dosing of cement, aggregates, water, and admixtures for consistent strength across every cubic meter.
            </Card>

            <Card title="Slump & Temperature Checks" href="/divisions/ready-mix/delivery" linkLabel="View Delivery Zones">
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "var(--color-primary-700)" }}>
                <ShieldCheck size={18} />
                <strong>On-Site Verification</strong>
              </div>
              Slump cone testing at plant dispatch and on arrival at your pour site prior to discharge.
            </Card>

            <Card title="28-Day Cube Testing" href="/resources" linkLabel="Download Certificates">
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "var(--color-primary-700)" }}>
                <FlaskConical size={18} />
                <strong>Compressive Strength Lab</strong>
              </div>
              Standard 7-day and 28-day concrete cube crushing reports logged per batch number for structural sign-off.
            </Card>
          </CardGrid>
        </Container>
      </Section>

      <Section id="rmx-faq" eyebrow="Technical FAQs" title="Ready-Mix Specifications">
        <Container>
          <Accordion items={[...READY_MIX_FAQS]} />
        </Container>
      </Section>
    </>
  );
}
