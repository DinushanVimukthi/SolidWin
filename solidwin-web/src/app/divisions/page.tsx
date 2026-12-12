import type { Metadata } from "next";
import { BusinessDivisionsSection } from "@/components/home/BusinessDivisionsSection";

export const metadata: Metadata = {
  title: "Our Business Divisions",
  description: "Integrated solutions across Solidwin Hardware, Construction, Ready-Mix Concrete, and Precast Concrete.",
};

export default function DivisionsIndexPage() {
  return <BusinessDivisionsSection />;
}
