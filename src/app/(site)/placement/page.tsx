import type { Metadata } from "next";

import PlacementHero from "@/components/placement/PlacementHero";
import PlacementSnapshot from "@/components/placement/PlacementSnapshot";
import PlacementAdvantage from "@/components/placement/PlacementAdvantage";
import PlacementCorporate from "@/components/placement/PlacementCorporate";
import PlacementCTA from "@/components/placement/PlacementCTA";
import PlacementFaqs from "@/components/placement/PlacementFaqs";
import PlacementSupport from "@/components/placement/PlacementSupport";
import { getCanonicalUrl, withPageSeo } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";

const pageMetadata: Metadata = {
  title: "Placement | FOSTIIMA Business School",
  description:
    "Explore placement opportunities at FOSTIIMA Business School, including corporate linkages, industry interaction and placement support.",

  alternates: {
    canonical: getCanonicalUrl("/placement"),
  },

  openGraph: {
    type: "website",
    url: getCanonicalUrl("/placement"),
    title: "Placement | FOSTIIMA Business School",
    description:
      "Explore placement opportunities at FOSTIIMA Business School, including corporate linkages, industry interaction and placement support.",
    siteName: "FOSTIIMA Business School",
  },
};

export default function PlacementPage() {
  return (
    <>
      <JsonLd data={PAGE_STRUCTURED_DATA["/placement"]} />

      <PlacementHero />

      <PlacementSupport />

      <PlacementSnapshot />

      <PlacementAdvantage />

      <PlacementCorporate />

      <PlacementFaqs />

      <PlacementCTA />
    </>
  );
}

export const metadata: Metadata = withPageSeo("/placement", pageMetadata);
