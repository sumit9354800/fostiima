import Link from "next/link";
import { Award, Landmark, Laptop } from "lucide-react";

import { BODY_TEXT, SectionHeading, TEXT_LINK } from "@/components/haryana/HaryanaUi";
import { HY_TINT } from "@/components/haryana/haryana-layout";
import { EYEBROWS, HARYANA_FEES } from "@/data/haryana-landing-content";

const SCHEDULE_TEXT = "Official Fostiima fee schedule";

// The DOCX fee table as written (tests/haryana-landing-content.test.ts checks
// its amounts and dates against src/data/fee-structure.ts), then the
// inclusions, Loans and Scholarships paragraphs as cards.
export default function HaryanaFees() {
  const [beforeSchedule, afterSchedule] = HARYANA_FEES.intro.split(SCHEDULE_TEXT);
  const { columns, rows } = HARYANA_FEES.table;

  return (
    <section id="fees" className={`${HY_TINT} scroll-mt-24`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#123b79]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading eyebrow={EYEBROWS.fees} lead={HARYANA_FEES.heading} />
          <p className={BODY_TEXT}>
            {beforeSchedule}
            {/* The schedule sentence links to the Fee Structure page, which has the same table. */}
            <Link href="/fee-structure" className={TEXT_LINK}>
              {SCHEDULE_TEXT}
            </Link>
            {afterSchedule}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="self-start overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#071a38] text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                <tr>
                  {columns.map((column) => (
                    <th key={column} scope="col" className="px-5 py-4 sm:px-6">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map(([item, amount], index) => {
                  const isTotal = index === 0;

                  return (
                    <tr key={item} className={isTotal ? "bg-[#f8faff]" : undefined}>
                      <th
                        scope="row"
                        className={`px-5 py-3.5 sm:px-6 ${isTotal ? "font-bold text-[#172f59]" : "font-medium text-slate-600"}`}
                      >
                        {item}
                      </th>
                      <td
                        className={`whitespace-nowrap px-5 py-3.5 font-bold sm:px-6 ${isTotal ? "text-[#c31e3b]" : "text-[#172f59]"}`}
                      >
                        {amount}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 self-start">
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f4c542]/15 text-[#9a7400]">
                <Laptop size={19} aria-hidden="true" />
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{HARYANA_FEES.inclusions}</p>
            </article>

            {[
              { ...HARYANA_FEES.loans, Icon: Landmark },
              { ...HARYANA_FEES.scholarships, Icon: Award },
            ].map(({ label, text, Icon }) => (
              <article key={label} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123b79]/8 text-[#123b79]">
                    <Icon size={19} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#172f59]">{label}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
