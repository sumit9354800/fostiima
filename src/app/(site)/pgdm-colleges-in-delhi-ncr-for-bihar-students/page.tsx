import type { Metadata } from "next";

import BiharAccommodation from "@/components/bihar/BiharAccommodation";
import BiharAdmission from "@/components/bihar/BiharAdmission";
import BiharApply from "@/components/bihar/BiharApply";
import BiharApprovals from "@/components/bihar/BiharApprovals";
import BiharCompare from "@/components/bihar/BiharCompare";
import BiharFaq from "@/components/bihar/BiharFaq";
import BiharFees from "@/components/bihar/BiharFees";
import BiharHero from "@/components/bihar/BiharHero";
import BiharPlacements from "@/components/bihar/BiharPlacements";
import BiharProgramme from "@/components/bihar/BiharProgramme";
import BiharTravel from "@/components/bihar/BiharTravel";
import BiharWhyDelhiNcr from "@/components/bihar/BiharWhyDelhiNcr";
import JsonLd from "@/components/seo/JsonLd";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { BIHAR_PATH, BIHAR_SEO } from "@/data/bihar-landing-content";
import { buildPageMetadata } from "@/lib/seo";

// Bihar location landing page, in the /fostiima-strength design. Content is
// from "Best PGDM College in Delhi NCR for Bihar Students.docx", in the
// document's order (src/data/bihar-landing-content.ts). The site
// layout already wraps every page in <main>, so the sections are returned in
// a fragment. Forms are the site's existing popups (openSiteForm); the
// floating actions, header, footer, WhatsApp and chatbot come from the layout.

const base = buildPageMetadata({
  title: BIHAR_SEO.title,
  description: BIHAR_SEO.description,
  path: BIHAR_PATH,
});

// The title already ends in "| FOSTIIMA"; "absolute" keeps buildPageMetadata
// from appending the site name a second time.
export const metadata: Metadata = {
  ...base,
  title: { absolute: BIHAR_SEO.title },
  openGraph: { ...base.openGraph, title: BIHAR_SEO.title },
  twitter: { ...base.twitter, title: BIHAR_SEO.title },
};

// Public (no longer in src/config/local-only-routes.ts), so it renders in
// production builds and is listed in /sitemap.xml and the /sitemap page.
export default function BiharPgdmPage() {
  return (
    <>
      <JsonLd data={PAGE_STRUCTURED_DATA[BIHAR_PATH]} />

      <BiharHero />
      <BiharWhyDelhiNcr />
      <BiharCompare />
      <BiharProgramme />
      <BiharApprovals />
      <BiharAdmission />
      <BiharFees />
      <BiharPlacements />
      <BiharTravel />
      <BiharAccommodation />
      <BiharFaq />
      <BiharApply />
    </>
  );
}
