import AdmissionEnquiryForm from "@/components/forms/AdmissionEnquiryForm";
import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { Eyebrow } from "@/components/haryana/HaryanaUi";
import { HY_NAVY } from "@/components/haryana/haryana-layout";
import type { StateLandingContent } from "@/components/state-landing/types";

// DOCX "Enquiry Form" in the Haryana/Bihar navy enquiry layout: the DOCX
// heading, text and any DOCX buttons on the left; the site's existing admission
// enquiry form on the right (the /pgdm-admission form, unchanged: same fields,
// validation, /api/admission-enquiries endpoint, attribution and tracking).
// No contact details are added: they are not in the DOCX (the footer shows
// them on every page).
export default function StateApply({ content }: { content: StateLandingContent }) {
  const { enquiry, eyebrows, key } = content;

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
          <Eyebrow tone="gold">{eyebrows.enquiry}</Eyebrow>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-4xl lg:text-[42px]">
            {enquiry.heading}
          </h2>
          <p className="mt-5 text-base leading-7 text-white/70">{enquiry.text}</p>

          {enquiry.buttons && enquiry.buttons.length > 0 && (
            <HaryanaCtaButtons buttons={enquiry.buttons} tone="dark" className="mt-9" />
          )}
        </div>

        <div id={`${key}-enquiry-form`} className="scroll-mt-28 text-left text-slate-900">
          <AdmissionEnquiryForm />
        </div>
      </div>
    </section>
  );
}
