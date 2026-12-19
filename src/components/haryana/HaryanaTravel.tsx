import { TrainFront } from "lucide-react";

import HaryanaAccommodation from "@/components/haryana/HaryanaAccommodation";
import { BODY_TEXT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HARYANA_HIGHWAYS } from "@/components/haryana/haryana-highways";
import { HIGHWAY_BADGE, HY_TINT } from "@/components/haryana/haryana-layout";
import { EYEBROWS, HARYANA_TRAVEL } from "@/data/haryana-landing-content";

// "Find your route" from the design reference (Haryana page.pdf, pages 1-2):
// one card per highway with its cities. Each city shows the DOCX route and
// approximate time text (HARYANA_TRAVEL.rows) in place of the reference's
// [km] · [time] placeholders, under the DOCX table's three column names. Below: "Near the
// campus" and the hostel/PG strip (HaryanaAccommodation).
export default function HaryanaTravel() {
  const { columns, rows, nearCampus } = HARYANA_TRAVEL;
  const rowFor = (city: string) => rows.find((row) => row.from === city);

  return (
    <section id="travel" className={`${HY_TINT} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading eyebrow={EYEBROWS.travel} lead={HARYANA_TRAVEL.heading} />
          <p className={BODY_TEXT}>{HARYANA_TRAVEL.intro}</p>
        </div>

        <ul className="mt-12 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-4">
          {HARYANA_HIGHWAYS.map((highway) => (
            <li key={highway.code} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <h3 className={HIGHWAY_BADGE}>{highway.code}</h3>
                <p className="text-xs text-slate-500">{highway.direction}</p>
              </div>

              <ul className="divide-y divide-slate-100">
                {highway.cities.map((city) => {
                  const row = rowFor(city);
                  if (!row) return null;

                  return (
                    <li key={city} className="py-4 last:pb-0">
                      <dl className="space-y-2 text-sm leading-6">
                        <div>
                          <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">{columns[0]}</dt>
                          <dd className="text-[15px] font-bold text-[#172f59]">{row.from}</dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">{columns[1]}</dt>
                          <dd className="text-slate-600">{row.route}</dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">{columns[2]}</dt>
                          <dd className="text-slate-600">{row.time}</dd>
                        </div>
                      </dl>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
          <TrainFront size={22} className="mt-1 shrink-0 text-[#c31e3b]" aria-hidden="true" />
          <p className="text-sm leading-7 text-slate-600 sm:text-[15px]">
            <strong className="font-bold text-[#172f59]">{nearCampus.label}</strong> {nearCampus.text}
          </p>
        </div>

        <HaryanaAccommodation />
      </div>
    </section>
  );
}
