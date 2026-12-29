import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Building2, Briefcase, Home, TrainFront } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import StateAccommodation from "@/components/state-landing/StateAccommodation";
import StateAdmission from "@/components/state-landing/StateAdmission";
import StateApply from "@/components/state-landing/StateApply";
import StateApprovals from "@/components/state-landing/StateApprovals";
import StateCompare from "@/components/state-landing/StateCompare";
import StateFaq from "@/components/state-landing/StateFaq";
import StateFees from "@/components/state-landing/StateFees";
import StateHero from "@/components/state-landing/StateHero";
import StatePlacements from "@/components/state-landing/StatePlacements";
import StateProgramme from "@/components/state-landing/StateProgramme";
import StateTravel from "@/components/state-landing/StateTravel";
import StateWhy from "@/components/state-landing/StateWhy";
import { areLocalOnlyRoutesEnabled } from "@/config/local-only-routes";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { HARYANA_CONTENT, HARYANA_PATH } from "@/data/haryana-landing-content";
import { buildPageMetadata } from "@/lib/seo";

// Haryana location landing page, in the state landing-page design shared with
// the Uttar Pradesh and Madhya Pradesh pages. Content is from the Haryana page
// content supplied on 29 Dec 2026, in the document's order
// (src/data/haryana-landing-content.ts).
// The site layout already wraps every page in <main>; the floating actions,
// header, footer, WhatsApp and chatbot come from the layout.

const { seo } = HARYANA_CONTENT;
const base = buildPageMetadata({ title: seo.title, description: seo.description, path: HARYANA_PATH });

// The title already ends in "| FOSTIIMA"; "absolute" keeps buildPageMetadata
// from appending the site name a second time.
export const metadata: Metadata = {
  ...base,
  title: { absolute: seo.title },
  openGraph: { ...base.openGraph, title: seo.title },
  twitter: { ...base.twitter, title: seo.title },
};

// One icon per document "Why" bullet: home stays close, corporate belt,
// where to live, rail and road options.
const WHY_ICONS = [Home, Briefcase, Building2, TrainFront];

export default function HaryanaPgdmPage() {
  // Local development only; 404 in production builds
  // (src/config/local-only-routes.ts).
  if (!areLocalOnlyRoutesEnabled()) notFound();

  return (
    <>
      <JsonLd data={PAGE_STRUCTURED_DATA[HARYANA_PATH]} />

      <StateHero content={HARYANA_CONTENT} />
      <StateWhy content={HARYANA_CONTENT} icons={WHY_ICONS} />
      <StateCompare content={HARYANA_CONTENT} />
      <StateProgramme content={HARYANA_CONTENT} />
      <StateApprovals content={HARYANA_CONTENT} />
      <StateAdmission content={HARYANA_CONTENT} />
      <StateFees content={HARYANA_CONTENT} />
      <StatePlacements content={HARYANA_CONTENT} />
      <StateTravel content={HARYANA_CONTENT} />
      <StateAccommodation content={HARYANA_CONTENT} />
      <StateFaq
        id="haryana-faqs"
        eyebrow={HARYANA_CONTENT.eyebrows.faq}
        heading={HARYANA_CONTENT.faq.heading}
        items={HARYANA_CONTENT.faq.items}
      />
      <StateApply content={HARYANA_CONTENT} />
    </>
  );
}
