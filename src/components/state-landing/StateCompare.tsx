import { CheckCircle2 } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_TINT } from "@/components/haryana/haryana-layout";
import type { StateLandingContent } from "@/components/state-landing/types";

// The compare panel of the Haryana/Bihar pages: heading and intro beside the
// DOCX checks as a numbered checklist, then the DOCX closing line (if any) and
// the "Check Your Eligibility" button. As on the Bihar page, the section is
// tinted (between two white sections), the panel white and the checks light.
export default function StateCompare({ content }: { content: StateLandingContent }) {
  const { compare, eyebrows } = content;

  return (
    <section id="compare" className={`${HY_TINT} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <SectionHeading eyebrow={eyebrows.compare} lead={compare.heading} />
            <p className={`mt-5 ${BODY_TEXT}`}>{compare.intro}</p>
          </div>

          <ol className="grid gap-3 sm:grid-cols-2">
            {compare.checks.map((check, index) => (
              <li key={check.label} className="rounded-xl border border-slate-200 bg-[#f5f8fc] p-5">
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

        <div
          className={`mt-8 flex flex-col gap-5 border-t border-slate-200 pt-8 lg:flex-row lg:items-center ${
            compare.outro ? "lg:justify-between" : "lg:justify-end"
          }`}
        >
          {compare.outro && (
            <p className="flex items-start gap-3 text-lg font-bold leading-snug text-[#172f59] sm:text-xl">
              <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-[#c31e3b]" aria-hidden="true" />
              {compare.outro}
            </p>
          )}
          <HaryanaCtaButtons buttons={compare.buttons} tone="light" className="shrink-0" />
        </div>
      </div>
    </section>
  );
}
