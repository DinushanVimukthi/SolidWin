import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { CompletedProjectsGrid } from "@/components/divisions/CompletedProjectsGrid";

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
      <CompletedProjectsGrid />
    </Section>
  );
}
