import { FileText } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import type { StateLandingContent } from "@/components/state-landing/types";

// Whole class names so Tailwind generates them. The steps sit in one row on
// desktop so the horizontal connector reads across (five on most pages, six
// on the West Bengal page).
const STEP_COLS: Record<number, string> = {
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

// Haryana/Bihar admission timeline: the DOCX steps as numbered red circles
// joined by a line (horizontal on desktop, vertical on phones), any DOCX
// lines after the steps, then the DOCX documents list, any DOCX lines after it, and "Start Your Application" in a
// white panel.
export default function StateAdmission({ content }: { content: StateLandingContent }) {
  const { admission, eyebrows } = content;
  const steps = admission.steps;

  return (
    <section id="admission" className={`${HY_WHITE} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={eyebrows.admission} lead={admission.heading} />
          <p className={`mt-5 ${BODY_TEXT}`}>{admission.intro}</p>
        </div>

        <ol className={`mt-12 grid gap-0 lg:gap-6 ${STEP_COLS[steps.length] ?? "lg:grid-cols-5"}`}>
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;

            return (
              <li key={step.label} className="relative flex gap-5 pb-8 lg:block lg:pb-0">
                {/* Connector: vertical on phones, horizontal on desktop. */}
                {!isLast && (
                  <>
                    <span aria-hidden="true" className="absolute left-4 top-9 bottom-0 w-px bg-slate-200 lg:hidden" />
                    <span aria-hidden="true" className="absolute left-12 right-0 top-4 hidden h-px bg-slate-200 lg:block" />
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

        {admission.afterSteps?.map((line) => (
          <p key={line} className={`mt-8 max-w-3xl ${BODY_TEXT}`}>
            {line}
          </p>
        ))}

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-[#c31e3b]" aria-hidden="true" />
                <h3 className="text-xl font-bold text-[#172f59]">{admission.documentsHeading}</h3>
              </div>
              {admission.documentsIntro && (
                <p className="mt-4 text-sm leading-6 text-slate-600">{admission.documentsIntro}</p>
              )}
              <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {admission.documents.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c31e3b]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {admission.notes?.map((note) => (
                <p key={note} className="mt-5 text-sm leading-6 text-slate-600">
                  {note}
                </p>
              ))}
            </div>

            <HaryanaCtaButtons buttons={admission.buttons} tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
