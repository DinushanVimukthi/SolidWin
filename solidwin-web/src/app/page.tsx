import type { Metadata } from "next";
import { FeaturedHeroCarousel } from "@/components/home/FeaturedHeroCarousel";
import { BusinessDivisionsSection } from "@/components/home/BusinessDivisionsSection";
import { QuickLinksBand } from "@/components/home/QuickLinksBand";
import { CardGrid } from "@/components/layout/CardGrid";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { constructionServices } from "@/data/divisions";

export const metadata: Metadata = {
  title: { absolute: "Solidwin | Construction, Ready-Mix, Hardware & Precast" },
  description:
    "Solidwin delivers construction services, ready-mix concrete, hardware supply, and precast concrete products.",
};

export default function HomePage() {
  return (
    <>
      {/* 1. Featured Project Split Hero Carousel */}
      <FeaturedHeroCarousel />

      {/* 2. Construction for every sector */}
      <Section id="services-title" eyebrow="What we build" title="Construction for every sector">
        <CardGrid>
          {constructionServices.map((s) => (
            <Card key={s.id} title={s.title} image={s.image} href={s.href} linkLabel="Learn More">
              {s.description}
            </Card>
          ))}
        </CardGrid>
      </Section>

      {/* 3. Quick Project Tools Band */}
      <QuickLinksBand />

      {/* 4. Our business divisions (Admin-configurable) */}
      <BusinessDivisionsSection />
    </>
  );
}
