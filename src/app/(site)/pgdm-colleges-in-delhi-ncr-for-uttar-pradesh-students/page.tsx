import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Briefcase, Presentation, TrainFront, Users } from "lucide-react";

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
import { UP_CONTENT, UP_PATH } from "@/data/up-landing-content";
import { buildPageMetadata } from "@/lib/seo";

// Uttar Pradesh location landing page, in the Haryana/Bihar landing-page
// design. Content is from "Best PGDM Colleges in Delhi NCR for UP Students _
// Fostiima.docx", in the document's order (src/data/up-landing-content.ts).
// The site layout already wraps every page in <main>; the floating actions,
// header, footer, WhatsApp and chatbot come from the layout.

const { seo } = UP_CONTENT;
const base = buildPageMetadata({ title: seo.title, description: seo.description, path: UP_PATH });

// The DOCX title already ends in "| Fostiima"; "absolute" keeps
// buildPageMetadata from appending the site name a second time.
export const metadata: Metadata = {
  ...base,
  title: { absolute: seo.title },
  openGraph: { ...base.openGraph, title: seo.title },
  twitter: { ...base.twitter, title: seo.title },
};

// One icon per DOCX "Why" bullet: industry, guest lectures, family distance, metro.
const WHY_ICONS = [Briefcase, Presentation, Users, TrainFront];

export default function UttarPradeshPgdmPage() {
  // Local development only for now; 404 in production builds
  // (src/config/local-only-routes.ts).
  if (!areLocalOnlyRoutesEnabled()) notFound();

  return (
    <>
      <JsonLd data={PAGE_STRUCTURED_DATA[UP_PATH]} />

      <StateHero content={UP_CONTENT} />
      <StateWhy content={UP_CONTENT} icons={WHY_ICONS} />
      <StateCompare content={UP_CONTENT} />
      <StateProgramme content={UP_CONTENT} />
      <StateApprovals content={UP_CONTENT} />
      <StateAdmission content={UP_CONTENT} />
      <StateFees content={UP_CONTENT} />
      <StatePlacements content={UP_CONTENT} />
      <StateTravel content={UP_CONTENT} />
      <StateAccommodation content={UP_CONTENT} />
      <StateFaq
        id="up-faqs"
        eyebrow={UP_CONTENT.eyebrows.faq}
        heading={UP_CONTENT.faq.heading}
        items={UP_CONTENT.faq.items}
      />
      <StateApply content={UP_CONTENT} />
    </>
  );
}
