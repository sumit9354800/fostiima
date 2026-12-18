import { CheckCircle2, FileText } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, CARD, CardCircle, CardNumber, SECTION_WHITE, SectionHeading } from "@/components/haryana/HaryanaUi";
import { EYEBROWS, HARYANA_ADMISSION } from "@/data/haryana-landing-content";

// The DOCX's five numbered steps as the reference page's numbered cards, then
// "Keep these ready:" and the "Start Your Application" button.
export default function HaryanaAdmission() {
  return (
    <section id="admission" className={`${SECTION_WHITE} scroll-mt-24`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#c31e3b]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={EYEBROWS.admission} lead={HARYANA_ADMISSION.heading} />
          <p className={`mt-5 ${BODY_TEXT}`}>{HARYANA_ADMISSION.intro}</p>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HARYANA_ADMISSION.steps.map((step, index) => (
            <li key={step.title} className={CARD}>
              <div className="flex items-start justify-between">
                <CardNumber index={index} />
                <CheckCircle2 size={19} className="text-[#c31e3b]" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-base font-bold leading-6 text-[#172f59]">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">{step.text}</p>
              <CardCircle />
            </li>
          ))}
        </ol>

        <div className="mt-6 overflow-hidden rounded-2xl bg-[#071a38]">
          <div className="grid lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-[#f4c542]" aria-hidden="true" />
                <h3 className="text-xl font-bold text-white sm:text-2xl">{HARYANA_ADMISSION.documentsHeading}</h3>
              </div>
              <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {HARYANA_ADMISSION.documents.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-white/75">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f4c542]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 p-7 sm:p-9 lg:border-l lg:border-t-0">
              <HaryanaCtaButtons buttons={HARYANA_ADMISSION.buttons} tone="dark" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
