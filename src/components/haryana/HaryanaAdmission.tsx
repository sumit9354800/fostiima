import { FileText } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import { EYEBROWS, HARYANA_ADMISSION, HARYANA_FEES, HARYANA_PROGRAMME } from "@/data/haryana-landing-content";

const label = (text: string) => text.replace(/:$/, "");

// The design reference's "Admissions" timeline (Haryana page.pdf, page 2):
// numbered red circles joined by a line, horizontal on desktop and vertical
// on phones. It shows all five DOCX steps (the reference shows four).
//
// The strip below uses existing values only: the programme duration, the
// fee table's total and the Scholarships text. The reference's eligibility
// percentage does not exist in the content, so it is not shown; eligibility
// is step 1. The full fee table, loans and scholarships are in HaryanaFees.
const STRIP = [
  { term: label(HARYANA_PROGRAMME.facts[0].label), value: HARYANA_PROGRAMME.facts[0].text },
  { term: HARYANA_FEES.table.rows[0][0], value: HARYANA_FEES.table.rows[0][1] },
  { term: label(HARYANA_FEES.scholarships.label), value: HARYANA_FEES.scholarships.text },
];

export default function HaryanaAdmission() {
  const steps = HARYANA_ADMISSION.steps;

  return (
    <section id="admission" className={`${HY_WHITE} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={EYEBROWS.admission} lead={HARYANA_ADMISSION.heading} />
          <p className={`mt-5 ${BODY_TEXT}`}>{HARYANA_ADMISSION.intro}</p>
        </div>

        <ol className="mt-12 grid gap-0 lg:grid-cols-5 lg:gap-6">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;

            return (
              <li key={step.title} className="relative flex gap-5 pb-8 lg:block lg:pb-0">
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
                  <h3 className="text-base font-bold leading-6 text-[#172f59]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 md:grid-cols-3">
          {STRIP.map((item) => (
            <div key={item.term} className="bg-[#f5f8fc] px-6 py-5">
              <dt className="text-xs text-slate-500">{item.term}</dt>
              <dd className="mt-1 text-[15px] font-bold leading-6 text-[#172f59]">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-[#c31e3b]" aria-hidden="true" />
                <h3 className="text-xl font-bold text-[#172f59]">{HARYANA_ADMISSION.documentsHeading}</h3>
              </div>
              <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {HARYANA_ADMISSION.documents.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c31e3b]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <HaryanaCtaButtons buttons={HARYANA_ADMISSION.buttons} tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
