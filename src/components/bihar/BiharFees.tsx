import Link from "next/link";
import { Award, Landmark, Laptop } from "lucide-react";

import { BODY_TEXT, SectionHeading, TEXT_LINK } from "@/components/haryana/HaryanaUi";
import { HY_TINT } from "@/components/haryana/haryana-layout";
import { EYEBROWS, BIHAR_FEES } from "@/data/bihar-landing-content";

// The document's fee table as written: Amount and Due date columns, seven
// rows, and its "Total amount" line as the table footer
// (tests/bihar-landing-content.test.ts checks its amounts and dates against
// src/data/fee-structure.ts). Then the inclusions, living-expenses, Loans and
// scholarships paragraphs as cards.
export default function BiharFees() {
  const { intro, table } = BIHAR_FEES;
  const { columns, rows, total } = table;

  return (
    <section id="fees" className={`${HY_TINT} scroll-mt-24`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#123b79]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading eyebrow={EYEBROWS.fees} lead={BIHAR_FEES.heading} />
          <p className={BODY_TEXT}>
            {intro.before}
            <Link href={intro.href} className={TEXT_LINK}>
              {intro.link}
            </Link>
            {intro.after}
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
                {rows.map(([amount, due]) => (
                  <tr key={due}>
                    <th scope="row" className="whitespace-nowrap px-5 py-3.5 font-bold text-[#172f59] sm:px-6">
                      {amount}
                    </th>
                    <td className="px-5 py-3.5 font-medium text-slate-600 sm:px-6">{due}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-slate-200 bg-[#f8faff]">
                <tr>
                  <td colSpan={columns.length} className="px-5 py-4 font-bold text-[#c31e3b] sm:px-6">
                    {total}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="grid gap-4 self-start">
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f4c542]/15 text-[#9a7400]">
                <Laptop size={19} aria-hidden="true" />
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{BIHAR_FEES.inclusions}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{BIHAR_FEES.livingCosts}</p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123b79]/8 text-[#123b79]">
                  <Landmark size={19} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#172f59]">{BIHAR_FEES.loans.label}</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{BIHAR_FEES.loans.text}</p>
            </article>

            {/* The document gives the scholarships line no label, so no heading. */}
            <article className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123b79]/8 text-[#123b79]">
                <Award size={19} aria-hidden="true" />
              </div>
              <p className="text-sm leading-6 text-slate-600">{BIHAR_FEES.scholarships.text}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
