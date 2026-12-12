import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ContactForm } from "@/features/contact/ContactForm";
import { HowCanWeHelpCard } from "@/components/contact/HowCanWeHelpCard";

export const metadata: Metadata = {
  title: "Contact Us | Solidwin Precast Concrete",
  description: "Contact the Solidwin Precast Concrete division for specifications, testing certificates, and dispatch scheduling.",
};

export default function PrecastContactPage() {
  return (
    <Section
      eyebrow="Solidwin Precast Concrete"
      title="Contact Us"
      description="Tell us what you need. Our team will review your request."
    >
      <Container>
        <div
          style={{
            display: "grid",
            gap: "var(--space-6)",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            alignItems: "start",
          }}
        >
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              padding: "var(--space-6)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <ContactForm />
          </div>

          <HowCanWeHelpCard />
        </div>
      </Container>
    </Section>
  );
}
