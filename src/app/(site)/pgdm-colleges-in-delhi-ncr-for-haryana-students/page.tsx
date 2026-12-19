import type { Metadata } from "next";
import { notFound } from "next/navigation";

import HaryanaAdmission from "@/components/haryana/HaryanaAdmission";
import HaryanaApply from "@/components/haryana/HaryanaApply";
import HaryanaApprovals from "@/components/haryana/HaryanaApprovals";
import HaryanaCompare from "@/components/haryana/HaryanaCompare";
import HaryanaFaq from "@/components/haryana/HaryanaFaq";
import HaryanaFees from "@/components/haryana/HaryanaFees";
import HaryanaHero from "@/components/haryana/HaryanaHero";
import HaryanaPlacements from "@/components/haryana/HaryanaPlacements";
import HaryanaProgramme from "@/components/haryana/HaryanaProgramme";
import HaryanaStateLinks from "@/components/haryana/HaryanaStateLinks";
import HaryanaTravel from "@/components/haryana/HaryanaTravel";
import HaryanaWhyDelhiNcr from "@/components/haryana/HaryanaWhyDelhiNcr";
import JsonLd from "@/components/seo/JsonLd";
import { areLocalOnlyRoutesEnabled } from "@/config/local-only-routes";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { HARYANA_PATH, HARYANA_SEO } from "@/data/haryana-landing-content";
import { buildPageMetadata } from "@/lib/seo";

// Haryana location landing page. Content is from "Best PGDM College in Delhi
// NCR for Haryana Students.docx" (src/data/haryana-landing-content.ts); the
// design follows "Haryana page.pdf". Sections are in the document's order
// except travel and accommodation, which follow the Why and Compare sections
// as in the design (HaryanaTravel renders HaryanaAccommodation as its navy
// strip). Compare stays before them so its closing line ("Below are answers
// to each of these questions…") still holds. The site
// layout already wraps every page in <main>, so the sections are returned in
// a fragment. Forms are the site's existing popups (openSiteForm); the
// floating actions, header, footer, WhatsApp and chatbot come from the layout.

const base = buildPageMetadata({
  title: HARYANA_SEO.title,
  description: HARYANA_SEO.description,
  path: HARYANA_PATH,
});

// The title already ends in "| FOSTIIMA"; "absolute" keeps buildPageMetadata
// from appending the site name a second time.
export const metadata: Metadata = {
  ...base,
  title: { absolute: HARYANA_SEO.title },
  openGraph: { ...base.openGraph, title: HARYANA_SEO.title },
  twitter: { ...base.twitter, title: HARYANA_SEO.title },
};

export default function HaryanaPgdmPage() {
  // Local development only until the redesign; 404 in production builds
  // (src/config/local-only-routes.ts).
  if (!areLocalOnlyRoutesEnabled()) notFound();

  return (
    <>
      <JsonLd data={PAGE_STRUCTURED_DATA[HARYANA_PATH]} />

      <HaryanaHero />
      <HaryanaWhyDelhiNcr />
      <HaryanaCompare />
      <HaryanaTravel />
      <HaryanaProgramme />
      <HaryanaApprovals />
      <HaryanaAdmission />
      <HaryanaFees />
      <HaryanaPlacements />
      <HaryanaFaq />
      <HaryanaApply />
      <HaryanaStateLinks />
    </>
  );
}
