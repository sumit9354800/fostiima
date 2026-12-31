import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Briefcase, CalendarDays, TrainFront, Users } from "lucide-react";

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
import { WEST_BENGAL_CONTENT, WEST_BENGAL_PATH } from "@/data/west-bengal-landing-content";
import { buildPageMetadata } from "@/lib/seo";

// West Bengal location landing page, in the state landing-page design shared
// with the Uttar Pradesh, Madhya Pradesh and Haryana pages. Content is from the
// West Bengal page content supplied on 30 Dec 2026, in the document's order
// (src/data/west-bengal-landing-content.ts).
// The site layout already wraps every page in <main>; the floating actions,
// header, footer, WhatsApp and chatbot come from the layout.

const { seo } = WEST_BENGAL_CONTENT;
const base = buildPageMetadata({ title: seo.title, description: seo.description, path: WEST_BENGAL_PATH });

// The document's title tag is used as written; "absolute" keeps
// buildPageMetadata from appending the site name.
export const metadata: Metadata = {
  ...base,
  title: { absolute: seo.title },
  openGraph: { ...base.openGraph, title: seo.title },
  twitter: { ...base.twitter, title: seo.title },
};

// One icon per document "Why" bullet: corporate hiring, industry events,
// a fresh network, the return trip home.
const WHY_ICONS = [Briefcase, CalendarDays, Users, TrainFront];

export default function WestBengalPgdmPage() {
  // Local development only; 404 in production builds
  // (src/config/local-only-routes.ts).
  if (!areLocalOnlyRoutesEnabled()) notFound();

  return (
    <>
      <JsonLd data={PAGE_STRUCTURED_DATA[WEST_BENGAL_PATH]} />

      <StateHero content={WEST_BENGAL_CONTENT} />
      <StateWhy content={WEST_BENGAL_CONTENT} icons={WHY_ICONS} />
      <StateCompare content={WEST_BENGAL_CONTENT} />
      <StateProgramme content={WEST_BENGAL_CONTENT} />
      <StateApprovals content={WEST_BENGAL_CONTENT} />
      <StateAdmission content={WEST_BENGAL_CONTENT} />
      <StateFees content={WEST_BENGAL_CONTENT} />
      <StatePlacements content={WEST_BENGAL_CONTENT} />
      <StateTravel content={WEST_BENGAL_CONTENT} />
      <StateAccommodation content={WEST_BENGAL_CONTENT} />
      <StateFaq
        id="west-bengal-faqs"
        eyebrow={WEST_BENGAL_CONTENT.eyebrows.faq}
        heading={WEST_BENGAL_CONTENT.faq.heading}
        items={WEST_BENGAL_CONTENT.faq.items}
      />
      <StateApply content={WEST_BENGAL_CONTENT} />
    </>
  );
}
