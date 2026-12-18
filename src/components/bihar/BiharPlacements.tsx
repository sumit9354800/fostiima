import Link from "next/link";
import { Building2 } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, SECTION_WHITE, SectionHeading, TEXT_LINK } from "@/components/haryana/HaryanaUi";
import { EYEBROWS, BIHAR_PLACEMENTS } from "@/data/bihar-landing-content";

// The DOCX figures as highlight tiles (navy band, as on the reference page),
// the recruiters, the report link and the "Request the Placement Report" button.
export default function BiharPlacements() {
  const { report, recruiters } = BIHAR_PLACEMENTS;

  return (
    <section id="placements" className={`${SECTION_WHITE} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={EYEBROWS.placements} lead={BIHAR_PLACEMENTS.heading} />
          <p className={`mt-5 ${BODY_TEXT}`}>{BIHAR_PLACEMENTS.intro}</p>
        </div>

        <dl className="mt-10 grid overflow-hidden rounded-2xl bg-[#071a38] sm:grid-cols-3">
          {BIHAR_PLACEMENTS.figures.map((figure, index) => (
            <div
              key={figure.label}
              className={`p-7 sm:p-8 ${index > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""}`}
            >
              <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f4c542]">{figure.label}</dt>
              <dd className="mt-3 text-3xl font-bold tracking-[-0.02em] text-white lg:text-4xl">{figure.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#123b79]/8 text-[#123b79]">
              <Building2 size={19} aria-hidden="true" />
            </div>
            <p className={`mt-4 ${BODY_TEXT}`}>{recruiters}</p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-[#f5f8fc] p-6 sm:p-7">
            <p className={BODY_TEXT}>
              {report.before}
              <Link href={report.href} className={TEXT_LINK}>
                {report.link}
              </Link>
              {report.after}
            </p>
            <HaryanaCtaButtons buttons={BIHAR_PLACEMENTS.buttons} tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
