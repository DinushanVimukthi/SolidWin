import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { ProjectsFilterGrid } from "@/features/projects/ProjectsFilterGrid";

export const metadata: Metadata = {
  title: "Our Projects | Solidwin",
  description:
    "Explore completed residential, commercial, industrial and infrastructure projects by Solidwin.",
};

export default function ProjectsPage() {
  return (
    <Section
      id="our-projects"
      title="Our Projects"
      description="Explore the existing project portfolio."
    >
      <ProjectsFilterGrid />
    </Section>
  );
}
