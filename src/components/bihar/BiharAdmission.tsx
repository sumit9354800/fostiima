import { FileText } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import { EYEBROWS, BIHAR_ADMISSION } from "@/data/bihar-landing-content";

// The DOCX's five numbered steps as the Haryana page's admission timeline
// (HaryanaAdmission.tsx): numbered red circles joined by a line, horizontal on
// desktop and vertical on phones. Then "Papers to have on hand:", the
// document's "Dates:" line and the "Start Your Application" button in a white
// panel.
//
// The Haryana page also shows a duration / total fee / scholarships strip
// here. Those values sit in other sections of this page's DOCX, so the strip
// is not added: it would repeat content in a position the DOCX does not use.
export default function BiharAdmission() {
  const steps = BIHAR_ADMISSION.steps;

  return (
    <section id="admission" className={`${HY_WHITE} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={EYEBROWS.admission} lead={BIHAR_ADMISSION.heading} />
          <p className={`mt-5 ${BODY_TEXT}`}>{BIHAR_ADMISSION.intro}</p>
        </div>

        <ol className="mt-12 grid gap-0 lg:grid-cols-5 lg:gap-6">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;

            return (
              <li key={step.label} className="relative flex gap-5 pb-8 lg:block lg:pb-0">
                {/* Connector: vertical on phones, horizontal on desktop. */}
                {!isLast && (
                  <>
                    <span aria-hidden="true" className="absolute left-4 top-9 bottom-0 w-px bg-slate-200 lg:hidden" />
                    <span
                      aria-hidden="true"
                      className="absolute left-12 right-0 top-4 hidden h-px bg-slate-200 lg:block"
                    />
                  </>
                )}
                <span
                  aria-hidden="true"
                  className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#c31e3b] text-sm font-bold text-white ring-4 ring-[#c31e3b]/15"
                >
                  {index + 1}
                </span>
                <div className="lg:mt-5">
                  <h3 className="text-base font-bold leading-6 text-[#172f59]">{step.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-[#c31e3b]" aria-hidden="true" />
                <h3 className="text-xl font-bold text-[#172f59]">{BIHAR_ADMISSION.documentsHeading}</h3>
              </div>
              <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {BIHAR_ADMISSION.documents.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c31e3b]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-slate-200 pt-5 text-sm leading-6 text-slate-600">
                <strong className="font-bold text-[#172f59]">{BIHAR_ADMISSION.dates.label}</strong>{" "}
                {BIHAR_ADMISSION.dates.text}
              </p>
            </div>

            <HaryanaCtaButtons buttons={BIHAR_ADMISSION.buttons} tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
