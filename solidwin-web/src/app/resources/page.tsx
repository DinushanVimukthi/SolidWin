import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Accordion } from "@/components/ui/Accordion";
import { ResourcesDocumentsGrid } from "@/features/resources/ResourcesDocumentsGrid";
import { generalFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Resources | Solidwin",
  description: "Technical documents, company profile, HSEQ policy, certificates, and frequently asked questions.",
};

export default function ResourcesPage() {
  return (
    <>
      <Section
        id="resources-docs"
        title="Resources"
        description="Technical documents and useful information."
      >
        <ResourcesDocumentsGrid />
      </Section>

      <Section id="faq-title" eyebrow="FAQ" title="Frequently asked questions">
        <Accordion items={generalFaqs} />
      </Section>
    </>
  );
}
