import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { companyValues } from "@/data/company";

export const metadata: Metadata = {
  title: "About Solidwin",
  description: "Building structures. Building trust. Learn about Solidwin's values and commitment to quality, safety, and partnership.",
};

export default function AboutPage() {
  return (
    <Section id="about-solidwin" title="About Solidwin">
      <Container>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", fontSize: "1.05rem" }}>
          Building structures. Building trust.
        </p>

        <div
          style={{
            display: "grid",
            gap: "var(--space-6)",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            alignItems: "stretch",
          }}
        >
          {/* Left: Construction Site Photo */}
          <div
            style={{
              position: "relative",
              minHeight: 340,
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
              border: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <Image
              src="/images/hero-construction.jpg"
              alt="Engineers reviewing plans on a Solidwin construction site"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>

          {/* Right: Values & Contact Card */}
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-md)",
              padding: "var(--space-6)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              {companyValues.map((val, idx) => (
                <div
                  key={val.id}
                  style={{
                    padding: "16px 0",
                    paddingTop: idx === 0 ? 0 : 16,
                    borderBottom: "1px solid var(--color-border)",
                  }}
                >
                  <h2
                    style={{
                      fontSize: 19,
                      fontWeight: 700,
                      color: "var(--color-primary-800)",
                      margin: "0 0 6px",
                    }}
                  >
                    {val.title}
                  </h2>
                  <p style={{ fontSize: 14.5, color: "var(--color-text-muted)", margin: 0 }}>
                    {val.description}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ paddingTop: "var(--space-5)" }}>
              <Button href="/contact" withArrow>
                Contact our team
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
