import { MoonStar, TrainFront } from "lucide-react";

import { BODY_TEXT, SECTION_TINT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { EYEBROWS, BIHAR_TRAVEL } from "@/data/bihar-landing-content";

// The DOCX travel table. One <table> for every width: below md each row is
// shown as a card and each cell carries its column name (data-label), so the
// table never needs a horizontal scrollbar on phones.
export default function BiharTravel() {
  const { columns, rows, nearCampus, important } = BIHAR_TRAVEL;

  return (
    <section id="travel" className={`${SECTION_TINT} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading eyebrow={EYEBROWS.travel} lead={BIHAR_TRAVEL.heading} />
          <p className={BODY_TEXT}>{BIHAR_TRAVEL.intro}</p>
        </div>

        <table className="mt-12 block w-full text-left text-sm md:table md:overflow-hidden md:rounded-2xl md:border md:border-slate-200 md:bg-white">
          <thead className="hidden bg-[#071a38] text-[10px] font-bold uppercase tracking-[0.14em] text-white md:table-header-group">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="px-6 py-4">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="grid gap-3 md:table-row-group md:divide-y md:divide-slate-100">
            {rows.map((row) => (
              <tr
                key={row.from}
                className="block rounded-2xl border border-slate-200 bg-white p-5 md:table-row md:rounded-none md:border-0 md:p-0"
              >
                <th
                  scope="row"
                  className="block text-base font-bold text-[#172f59] md:table-cell md:w-[20%] md:px-6 md:py-4 md:align-top md:text-sm"
                >
                  {row.from}
                </th>
                <td
                  data-label={columns[1]}
                  className="mt-3 block leading-6 text-slate-600 before:block before:text-[10px] before:font-bold before:uppercase before:tracking-[0.14em] before:text-slate-400 before:content-[attr(data-label)] md:mt-0 md:table-cell md:w-[40%] md:px-6 md:py-4 md:align-top md:before:hidden"
                >
                  {row.route}
                </td>
                <td
                  data-label={columns[2]}
                  className="mt-3 block leading-6 text-slate-600 before:block before:text-[10px] before:font-bold before:uppercase before:tracking-[0.14em] before:text-slate-400 before:content-[attr(data-label)] md:mt-0 md:table-cell md:px-6 md:py-4 md:align-top md:before:hidden"
                >
                  {row.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
            <TrainFront size={22} className="mt-1 shrink-0 text-[#123b79]" aria-hidden="true" />
            <p className={BODY_TEXT}>{nearCampus}</p>
          </div>
          <div className="flex gap-4 rounded-2xl bg-[#071a38] p-7 sm:p-8">
            <MoonStar size={22} className="mt-1 shrink-0 text-[#f4c542]" aria-hidden="true" />
            <p className="text-sm leading-7 text-white/75 sm:text-[15px]">
              <strong className="font-bold text-white">{important.label}</strong> {important.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
