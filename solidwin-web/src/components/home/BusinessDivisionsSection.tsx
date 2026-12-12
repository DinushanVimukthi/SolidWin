"use client";

import { CardGrid } from "@/components/layout/CardGrid";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { useSiteContent } from "@/lib/cms/site-content-store";

export function BusinessDivisionsSection() {
  const { content } = useSiteContent();

  return (
    <Section
      id="divisions-title"
      eyebrow="Integrated Solutions"
      title="Our business divisions"
    >
      <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 620 }}>
        Integrated solutions across construction and building materials.
      </p>
      <CardGrid columns={4}>
        {content.divisionCards.map((div) => (
          <Card
            key={div.id}
            title={div.title}
            image={{ src: div.image, alt: div.alt }}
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
