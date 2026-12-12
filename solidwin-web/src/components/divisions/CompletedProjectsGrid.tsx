"use client";

import { CardGrid } from "@/components/layout/CardGrid";
import { Card } from "@/components/ui/Card";
import { useProjects } from "@/lib/cms/projects-store";

export function CompletedProjectsGrid() {
  const { projects } = useProjects();

  return (
    <CardGrid columns={3}>
      {projects.map((project) => (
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
  );
}
