
import type { Metadata } from "next";

import AdmissionProcess from "@/components/admissions/AdmissionProcess";
import ApplicationRequirements from "@/components/admissions/ApplicationRequirements";
import ApplicationSubmission from "@/components/admissions/ApplicationSubmission";
import FeatSection from "@/components/admissions/FeatSection";
import HowToApplyFaqs from "@/components/admissions/HowToApplyFaqs";
import HowToApplyHero from "@/components/admissions/HowToApplyHero";
import PgdmOverview from "@/components/admissions/PgdmOverview";
import WorkExperience from "@/components/admissions/WorkExperience";
import { howToApplyData } from "@/data/how-to-apply";
import { getCanonicalUrl, withPageSeo } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";

const pageMetadata: Metadata = {
  title: "How to Apply | FOSTIIMA Business School",
  description:
    "Learn about the application requirements, admission process, PGDM eligibility, work experience criteria and FEAT at FOSTIIMA Business School.",

  alternates: {
    canonical: getCanonicalUrl("/how-to-apply"),
  },

  openGraph: {
    type: "website",
    url: getCanonicalUrl("/how-to-apply"),
    title: "How to Apply | FOSTIIMA Business School",
    description:
      "Learn about the application requirements, admission process, PGDM eligibility, work experience criteria and FEAT at FOSTIIMA Business School.",
    siteName: "FOSTIIMA Business School",
  },
};

export const metadata: Metadata = withPageSeo("/how-to-apply", pageMetadata);

export default function HowToApplyPage() {
  const {
    applicationRequirements,
    submission,
    applicationKit,
    pgdm,
    admissionProcess,
    workExperience,
    feat,
    faqs,
  } = howToApplyData;

  return (
    <main className="bg-white">
      <JsonLd data={PAGE_STRUCTURED_DATA["/how-to-apply"]} />

      <HowToApplyHero />

      <ApplicationRequirements
        requirements={applicationRequirements}
      />

      <ApplicationSubmission
        submission={submission}
        applicationKit={applicationKit}
      />

      <PgdmOverview
        title={pgdm.title}
        paragraphs={pgdm.paragraphs}
        programLine={pgdm.programLine}
      />

      <AdmissionProcess
        title={admissionProcess.title}
        intro={admissionProcess.intro}
        factors={admissionProcess.factors}
        cutoff={admissionProcess.cutoff}
      />

      <WorkExperience
        title={workExperience.title}
        paragraphs={workExperience.paragraphs}
      />

      <FeatSection
        title={feat.title}
        paragraphs={feat.paragraphs}
      />

      <HowToApplyFaqs faqs={faqs} />
    </main>
  );
}
