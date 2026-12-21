import { MoonStar, TrainFront } from "lucide-react";

import { BODY_TEXT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_TINT } from "@/components/haryana/haryana-layout";
import { EYEBROWS, BIHAR_TRAVEL } from "@/data/bihar-landing-content";

const DT = "text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400";

// The DOCX travel table in the Haryana page's route cards (HaryanaTravel.tsx):
// one white card per starting city, in the table's order, each showing the
// row's route and approximate time under the table's three column names.
// There is no highway grouping here (the Bihar rows have none). Below: the
// near-campus paragraph and the "Important:" note.
export default function BiharTravel() {
  const { columns, rows, nearCampus, important } = BIHAR_TRAVEL;

  return (
    <section id="travel" className={`${HY_TINT} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading eyebrow={EYEBROWS.travel} lead={BIHAR_TRAVEL.heading} />
          <p className={BODY_TEXT}>{BIHAR_TRAVEL.intro}</p>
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
                <div>
                  <dt className={DT}>{columns[2]}</dt>
                  <dd className="text-slate-600">{row.time}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
            <TrainFront size={22} className="mt-1 shrink-0 text-[#c31e3b]" aria-hidden="true" />
            <p className="text-sm leading-7 text-slate-600 sm:text-[15px]">{nearCampus}</p>
          </div>
          <div className="flex gap-4 rounded-2xl border border-slate-200 border-l-4 border-l-[#c31e3b] bg-white p-6 sm:p-7">
            <MoonStar size={22} className="mt-1 shrink-0 text-[#c31e3b]" aria-hidden="true" />
            <p className="text-sm leading-7 text-slate-600 sm:text-[15px]">
              <strong className="font-bold text-[#172f59]">{important.label}</strong> {important.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
