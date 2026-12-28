import { Building2 } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, Eyebrow } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import { Rich } from "@/components/state-landing/Rich";
import type { StateLandingContent } from "@/components/state-landing/types";

// Columns for the figures along the bottom of the banner (whole class names,
// so Tailwind generates them).
const BOTTOM_COLS: Record<number, string> = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" };

// The Haryana/Bihar navy placement banner: the DOCX heading and intro on the
// left, the DOCX figure named by placements.highlight large on the right, the
// other DOCX figures along the bottom. Then the recruiters paragraph (and any
// DOCX lines after it) and the report sentence (if any) with "Request the
// Placement Report".
export default function StatePlacements({ content }: { content: StateLandingContent }) {
  const { placements, eyebrows } = content;
  const { figures, recruiters, report } = placements;
  const highlight = figures.find((figure) => figure.label === placements.highlight) ?? figures[0];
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
              <Eyebrow tone="gold">{eyebrows.placements}</Eyebrow>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-4xl">{placements.heading}</h2>
              <p className="mt-4 text-[15px] leading-7 text-white/70">{placements.intro}</p>
            </div>

            <dl className="lg:text-right">
              <dt className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">{highlight.label}</dt>
              <dd className="mt-2 text-5xl font-extrabold tracking-[-0.03em] text-[#f4c542] sm:text-6xl">{highlight.value}</dd>
            </dl>
          </div>

          {others.length > 0 && (
            <dl className={`mt-10 grid gap-6 border-t border-white/10 pt-8 ${BOTTOM_COLS[others.length] ?? "sm:grid-cols-3"}`}>
              {others.map((figure) => (
                <div key={figure.label}>
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">{figure.label}</dt>
                  <dd className="mt-2 text-3xl font-bold tracking-[-0.02em] text-white">{figure.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
            {recruiters.label ? (
              <>
                <div className="flex items-center gap-3">
                  <RecruitersIcon />
                  <h3 className="text-lg font-bold text-[#172f59]">{recruiters.label}</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{recruiters.text}</p>
              </>
            ) : (
              <div className="flex gap-4">
                <RecruitersIcon />
                <p className="text-sm leading-7 text-slate-600">{recruiters.text}</p>
              </div>
            )}
            {placements.afterRecruiters?.map((item) => (
              <p key={item.label} className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                <strong className="font-bold text-[#172f59]">{item.label}</strong> {item.text}
              </p>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-[#f5f8fc] p-6 sm:p-7">
            {report && (
              <p className={BODY_TEXT}>
                <Rich value={report} />
              </p>
            )}
            <HaryanaCtaButtons buttons={placements.buttons} tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
}

function RecruitersIcon() {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123b79]/8 text-[#123b79]">
      <Building2 size={19} aria-hidden="true" />
    </div>
  );
}
