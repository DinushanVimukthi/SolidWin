import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ContactForm } from "@/features/contact/ContactForm";
import { HowCanWeHelpCard } from "@/components/contact/HowCanWeHelpCard";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Solidwin",
  description: "Tell us what you need. Our team will review your request across Construction, Ready-Mix, Hardware, and Precast.",
};

export default function ContactPage() {
  return (
    <Section id="contact-solidwin" title="Contact Solidwin">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", fontSize: "1.05rem" }}>
          Tell us what you need. Our team will review your request.
        </p>

        <div className={styles.gridContainer}>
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
