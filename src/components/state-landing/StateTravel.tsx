import { TrainFront } from "lucide-react";

import { BODY_TEXT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_TINT } from "@/components/haryana/haryana-layout";
import type { StateLandingContent } from "@/components/state-landing/types";

const DT = "text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400";

// The Haryana/Bihar route cards: one white card per row of the page's DOCX
// travel table, in table order, under the table's own column names. The time
// field is shown only for rows that have a time. Below: the DOCX near-campus
// paragraph.
export default function StateTravel({ content }: { content: StateLandingContent }) {
  const { travel, eyebrows } = content;
  const { columns, rows, nearCampus } = travel;

  return (
    <section id="travel" className={`${HY_TINT} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading eyebrow={eyebrows.travel} lead={travel.heading} />
          <p className={BODY_TEXT}>{travel.intro}</p>
        </div>

        <ul className="mt-12 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((row) => (
            <li key={row.from} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <dl className="space-y-2 text-sm leading-6">
                <div className="border-b border-slate-200 pb-4">
                  <dt className={DT}>{columns[0]}</dt>
                  <dd className="text-lg font-bold text-[#172f59]">{row.from}</dd>
                </div>
                <div className="pt-2">
                  <dt className={DT}>{columns[1]}</dt>
                  <dd className="text-slate-600">{row.route}</dd>
                </div>
                {row.time && columns[2] && (
                  <div>
                    <dt className={DT}>{columns[2]}</dt>
                    <dd className="text-slate-600">{row.time}</dd>
                  </div>
                )}
              </dl>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
          <TrainFront size={22} className="mt-1 shrink-0 text-[#c31e3b]" aria-hidden="true" />
          <p className="text-sm leading-7 text-slate-600 sm:text-[15px]">
            {nearCampus.label && <strong className="font-bold text-[#172f59]">{nearCampus.label}</strong>}
            {nearCampus.label && " "}
            {nearCampus.text}
          </p>
        </div>
      </div>
    </section>
  );
}
