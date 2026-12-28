import type { Metadata } from "next";
import { Briefcase, Home, Plane, Presentation } from "lucide-react";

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
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";
import { MP_CONTENT, MP_PATH } from "@/data/mp-landing-content";
import { buildPageMetadata } from "@/lib/seo";

// Madhya Pradesh location landing page, in the Haryana/Bihar landing-page
// design. Content is from the Madhya Pradesh page document supplied on
// 28 Dec 2026, in the document's order (src/data/mp-landing-content.ts).
// The site layout already wraps every page in <main>; the floating actions,
// header, footer, WhatsApp and chatbot come from the layout.

const { seo } = MP_CONTENT;
const base = buildPageMetadata({ title: seo.title, description: seo.description, path: MP_PATH });

// The document's title tag is used as written; "absolute" keeps buildPageMetadata from
// appending the site name (which would take it past 65 characters).
export const metadata: Metadata = {
  ...base,
  title: { absolute: seo.title },
  openGraph: { ...base.openGraph, title: seo.title },
  twitter: { ...base.twitter, title: seo.title },
};

// One icon per "Why" bullet: links home, jobs, events, parents.
const WHY_ICONS = [Plane, Briefcase, Presentation, Home];

// Public (no longer in src/config/local-only-routes.ts), so it renders in
// production builds and is listed in /sitemap.xml and the /sitemap page.
export default function MadhyaPradeshPgdmPage() {
  return (
    <>
      <JsonLd data={PAGE_STRUCTURED_DATA[MP_PATH]} />

      <StateHero content={MP_CONTENT} />
      <StateWhy content={MP_CONTENT} icons={WHY_ICONS} />
      <StateCompare content={MP_CONTENT} />
      <StateProgramme content={MP_CONTENT} />
      <StateApprovals content={MP_CONTENT} />
      <StateAdmission content={MP_CONTENT} />
      <StateFees content={MP_CONTENT} />
      <StatePlacements content={MP_CONTENT} />
      <StateTravel content={MP_CONTENT} />
      <StateAccommodation content={MP_CONTENT} />
      <StateFaq
        id="mp-faqs"
        eyebrow={MP_CONTENT.eyebrows.faq}
        heading={MP_CONTENT.faq.heading}
        items={MP_CONTENT.faq.items}
      />
      <StateApply content={MP_CONTENT} />
    </>
  );
}
