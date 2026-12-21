import AdmissionEnquiryForm from "@/components/forms/AdmissionEnquiryForm";
import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { Eyebrow } from "@/components/haryana/HaryanaUi";
import { HY_NAVY } from "@/components/haryana/haryana-layout";
import { EYEBROWS, BIHAR_ENQUIRY } from "@/data/bihar-landing-content";

// DOCX "Enquiry Form" in the Haryana page's navy enquiry layout
// (HaryanaApply.tsx): the DOCX heading, text and two buttons on the left; the
// site's existing admission enquiry form (the /pgdm-admission form, unchanged:
// same fields, validation, /api/admission-enquiries endpoint, attribution and
// tracking) on the right. The DOCX text asks visitors to share their details
// with the admissions team, which is what the form does.
//
// The Haryana page also lists the admissions phone, email and office hours
// here. They are not in this page's DOCX, so they are not added (the site
// footer shows them on every page).
export default function BiharApply() {
  return (
    <section id="apply" className={`${HY_NAVY} scroll-mt-24`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[360px] w-[360px] rounded-full bg-[#c31e3b]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-[10%] -z-10 h-[320px] w-[320px] rounded-full bg-[#123b79]/50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="lg:pt-4">
          <Eyebrow tone="gold">{EYEBROWS.enquiry}</Eyebrow>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-4xl lg:text-[42px]">
            {BIHAR_ENQUIRY.heading}
          </h2>
          <p className="mt-5 text-base leading-7 text-white/70">{BIHAR_ENQUIRY.text}</p>

          <HaryanaCtaButtons buttons={BIHAR_ENQUIRY.buttons} tone="dark" className="mt-9" />
        </div>

        <div id="bihar-enquiry-form" className="scroll-mt-28 text-left text-slate-900">
          <AdmissionEnquiryForm />
        </div>
      </div>
    </section>
  );
}
