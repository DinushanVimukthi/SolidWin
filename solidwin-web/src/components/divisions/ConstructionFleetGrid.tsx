"use client";

import { CardGrid } from "@/components/layout/CardGrid";
import { Card } from "@/components/ui/Card";
import { useCatalogueStore } from "@/lib/cms/catalogue-store";

export function ConstructionFleetGrid() {
  const { data } = useCatalogueStore();

  return (
    <CardGrid>
      {data.constructionFleet.map((item) => (
        <Card
          key={item.id}
          title={item.title}
          image={item.image}
          href="/divisions/construction/contact-us"
          linkLabel="Request Fleet Availability"
        >
          {item.description}
        </Card>
      ))}
    </CardGrid>
  );
}
