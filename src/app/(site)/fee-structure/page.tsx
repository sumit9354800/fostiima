import type { Metadata } from "next";

import CertificationDetails from "@/components/admissions/CertificationDetails";
import CuttingEdgeCourses from "@/components/admissions/CuttingEdgeCourses";
import FeeFaqs from "@/components/admissions/FeeFaqs";
import FeeInclusions from "@/components/admissions/FeeInclusions";
import FeeSchedule from "@/components/admissions/FeeSchedule";
import FeeStructureHero from "@/components/admissions/FeeStructureHero";
import SelectGroup from "@/components/admissions/SelectGroup";
import { feeStructureData } from "@/data/fee-structure";
import { getCanonicalUrl, withPageSeo } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import { PAGE_STRUCTURED_DATA } from "@/config/structured-data";

const pageMetadata: Metadata = {
  title: "Fee Structure | FOSTIIMA Business School",
  description:
    "Explore the fee structure, installment schedule, Select Group eligibility, fee inclusions, cutting edge courses and certification details for FOSTIIMA Business School PGDM Admissions 2026-28.",

  alternates: {
    canonical: getCanonicalUrl("/fee-structure"),
  },

  openGraph: {
    type: "website",
    url: getCanonicalUrl("/fee-structure"),
    title: "Fee Structure | FOSTIIMA Business School",
    description:
      "Explore the fee structure, installment schedule, Select Group eligibility, fee inclusions, cutting edge courses and certification details for FOSTIIMA Business School PGDM Admissions 2026-28.",
    siteName: "FOSTIIMA Business School",
  },
};

export default function FeeStructurePage() {
  const {
    title,
    program,
    totalFee,
    installments,
    selectGroup,
    inclusions,
    cuttingEdgeCourses,
    certificationDetails,
    scheduleIntro,
    scheduleNote,
    faqs,
  } = feeStructureData;

  return (
    <main className="bg-white">
      <JsonLd data={PAGE_STRUCTURED_DATA["/fee-structure"]} />

      <FeeStructureHero title={title} program={program} totalFee={totalFee} />

      <FeeSchedule
        installments={installments}
        intro={scheduleIntro}
        note={scheduleNote}
      />

      <SelectGroup
        totalFee={selectGroup.totalFee}
        placement={selectGroup.placement}
        eligibility={selectGroup.eligibility}
      />

      <FeeInclusions inclusions={inclusions} />

      <CuttingEdgeCourses courses={cuttingEdgeCourses} />

      <CertificationDetails details={certificationDetails} />

      <FeeFaqs faqs={faqs} />
    </main>
  );
}

export const metadata: Metadata = withPageSeo("/fee-structure", pageMetadata);
