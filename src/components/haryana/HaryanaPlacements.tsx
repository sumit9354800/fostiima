import Link from "next/link";
import { Building2 } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, Eyebrow, TEXT_LINK } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import { EYEBROWS, HARYANA_PLACEMENTS } from "@/data/haryana-landing-content";

const HIGHLIGHT_LABEL = "Average package:";

// The design reference's navy placement banner (Haryana page.pdf, page 3):
// statement on the left, the large LPA figure on the right. The statement is
// the DOCX heading and intro; the figure is the DOCX average package. The
// other two DOCX figures sit along the bottom of the banner. The reference's
// "Batch 2023 - 25", "above" and "+" are not in the content and are not used.
export default function HaryanaPlacements() {
  const { report, companies, figures } = HARYANA_PLACEMENTS;
  const highlight = figures.find((figure) => figure.label === HIGHLIGHT_LABEL) ?? figures[0];
  const others = figures.filter((figure) => figure !== highlight);

  return (
    <section id="placements" className={`${HY_WHITE} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#071a38] p-6 text-white sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#c31e3b]/20 blur-3xl"
          />

          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:gap-12">
            <div>
              <Eyebrow tone="gold">{EYEBROWS.placements}</Eyebrow>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-4xl">
                {HARYANA_PLACEMENTS.heading}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-white/70">{HARYANA_PLACEMENTS.intro}</p>
            </div>

            <dl className="lg:text-right">
              <dt className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">{highlight.label}</dt>
              <dd className="mt-2 text-5xl font-extrabold tracking-[-0.03em] text-[#f4c542] sm:text-6xl">
                {highlight.value}
              </dd>
            </dl>
          </div>

          <dl className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
            {others.map((figure) => (
              <div key={figure.label}>
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">{figure.label}</dt>
                <dd className="mt-2 text-3xl font-bold tracking-[-0.02em] text-white">{figure.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123b79]/8 text-[#123b79]">
                <Building2 size={19} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#172f59]">{companies.label}</h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">{companies.text}</p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-[#f5f8fc] p-6 sm:p-7">
            <p className={BODY_TEXT}>
              {report.before}
              <Link href={report.href} className={TEXT_LINK}>
                {report.link}
              </Link>
              {report.after}
            </p>
            <HaryanaCtaButtons buttons={HARYANA_PLACEMENTS.buttons} tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
