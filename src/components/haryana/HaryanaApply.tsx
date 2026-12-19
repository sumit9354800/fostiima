import { Clock3, Mail, Phone } from "lucide-react";

import AdmissionEnquiryForm from "@/components/forms/AdmissionEnquiryForm";
import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { Eyebrow } from "@/components/haryana/HaryanaUi";
import { HY_NAVY } from "@/components/haryana/haryana-layout";
import { ADMISSIONS_PHONE } from "@/config/contact";
import { EYEBROWS, HARYANA_ENQUIRY } from "@/data/haryana-landing-content";

// The site's admissions contact details, as shown in the global footer
// (src/components/layout/Footer.tsx).
const ADMISSIONS_EMAIL = "admissions@fostiima.org";
const OFFICE_HOURS = "09:00am to 06:00pm";

// DOCX "Enquiry Form" in the design reference's navy "Start here" layout
// (Haryana page.pdf, page 3): the DOCX text, its two buttons and the
// admissions contact details on the left; the site's existing admission
// enquiry form (the /pgdm-admission form, unchanged: same fields, validation,
// /api/admission-enquiries endpoint, attribution and tracking) on the right.
export default function HaryanaApply() {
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
            {HARYANA_ENQUIRY.heading}
          </h2>
          <p className="mt-5 text-base leading-7 text-white/70">{HARYANA_ENQUIRY.text}</p>

          <ul className="mt-8 space-y-3 text-sm text-white/75">
            <li>
              <a href={ADMISSIONS_PHONE.href} className="inline-flex items-center gap-3 transition-colors hover:text-white">
                <Phone size={16} className="text-[#f4c542]" aria-hidden="true" />
                {ADMISSIONS_PHONE.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${ADMISSIONS_EMAIL}`} className="inline-flex items-center gap-3 transition-colors hover:text-white">
                <Mail size={16} className="text-[#f4c542]" aria-hidden="true" />
                {ADMISSIONS_EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock3 size={16} className="text-[#f4c542]" aria-hidden="true" />
              {OFFICE_HOURS}
            </li>
          </ul>

          <HaryanaCtaButtons buttons={HARYANA_ENQUIRY.buttons} tone="dark" className="mt-9" />
        </div>

        <div id="haryana-enquiry-form" className="scroll-mt-28 text-left text-slate-900">
          <AdmissionEnquiryForm />
        </div>
      </div>
    </section>
  );
}
