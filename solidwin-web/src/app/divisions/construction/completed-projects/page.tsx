import type { Metadata } from "next";
import { CardGrid } from "@/components/layout/CardGrid";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Completed Projects | Solidwin Construction",
  description: "Portfolio of completed residential, commercial, and industrial construction projects by Solidwin.",
};

export default function CompletedProjectsPage() {
  return (
    <Section eyebrow="Solidwin Construction" title="Completed Projects">
      <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)", maxWidth: 640 }}>
        Delivered residential, commercial, and industrial developments with verified structural quality and on-time handover.
      </p>
      <CardGrid>
        {PROJECTS.map((project) => (
          <Card
            key={project.slug}
            title={project.title}
            image={{ src: project.featuredImage, alt: project.title }}
            href={`/projects/${project.slug}`}
            linkLabel="View Case Study"
          >
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--color-primary-700)", marginBottom: 6 }}>
              {project.location} • Completed {project.completionDate}
            </div>
            {project.scope}
          </Card>
        ))}
      </CardGrid>
    </Section>
  );
}
