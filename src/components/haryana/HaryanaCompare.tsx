import { CheckCircle2 } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { PAGE_X } from "@/components/haryana/haryana-layout";
import { EYEBROWS, HARYANA_COMPARE } from "@/data/haryana-landing-content";

// Follows the Why section on the same white background (no top padding).
// DOCX "How Should You Compare PGDM Colleges?". Not in the design reference;
// shown as a light panel in the reference's style: the four checks as a
// numbered checklist, then the closing line and "Check Your Eligibility".
export default function HaryanaCompare() {
  return (
    <section id="compare" className={`relative scroll-mt-24 overflow-hidden bg-white pb-16 lg:pb-24 ${PAGE_X}`}>
      <div className="relative mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-[#f5f8fc] p-6 sm:p-10 lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <SectionHeading eyebrow={EYEBROWS.compare} lead={HARYANA_COMPARE.heading} />
            <p className={`mt-5 ${BODY_TEXT}`}>{HARYANA_COMPARE.intro}</p>
          </div>

          <ol className="grid gap-3 sm:grid-cols-2">
            {HARYANA_COMPARE.checks.map((check, index) => (
              <li key={check.label} className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#c31e3b] text-xs font-bold text-white"
                  >
                    {index + 1}
                  </span>
                  <h3 className="text-base font-bold text-[#172f59]">{check.label}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{check.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-slate-200 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex items-start gap-3 text-lg font-bold leading-snug text-[#172f59] sm:text-xl">
            <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-[#c31e3b]" aria-hidden="true" />
            {HARYANA_COMPARE.outro}
          </p>
          <HaryanaCtaButtons buttons={HARYANA_COMPARE.buttons} tone="light" className="shrink-0" />
        </div>
      </div>
    </section>
  );
}
