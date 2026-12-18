import { CheckCircle2 } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, CARD, CardCircle, CardNumber, SECTION_TINT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { EYEBROWS, HARYANA_COMPARE } from "@/data/haryana-landing-content";

// DOCX "How Should You Compare PGDM Colleges?": the four checks as numbered
// cards, then the closing line and the "Check Your Eligibility" button in the
// reference page's navy band.
export default function HaryanaCompare() {
  return (
    <section id="compare" className={`${SECTION_TINT} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={EYEBROWS.compare} lead={HARYANA_COMPARE.heading} />
          <p className={`mt-5 ${BODY_TEXT}`}>{HARYANA_COMPARE.intro}</p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HARYANA_COMPARE.checks.map((check, index) => (
            <li key={check.label} className={CARD}>
              <div className="flex items-start justify-between">
                <CardNumber index={index} />
                <CheckCircle2 size={19} className="text-[#c31e3b]" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-base font-bold text-[#172f59]">{check.label}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">{check.text}</p>
              <CardCircle />
            </li>
          ))}
        </ul>

        <div className="mt-6 overflow-hidden rounded-2xl bg-[#071a38]">
          <div className="flex flex-col gap-6 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-xl font-bold leading-snug text-white sm:text-2xl">{HARYANA_COMPARE.outro}</p>
            <HaryanaCtaButtons buttons={HARYANA_COMPARE.buttons} tone="dark" className="shrink-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
