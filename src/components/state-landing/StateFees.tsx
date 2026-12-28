import { Award, Landmark, Laptop } from "lucide-react";

import { BODY_TEXT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_TINT } from "@/components/haryana/haryana-layout";
import { Rich } from "@/components/state-landing/Rich";
import type { StateLandingContent } from "@/components/state-landing/types";

// Haryana/Bihar fees layout: the DOCX fee table (the total in red: the first
// row, or the DOCX total after the rows when the content gives one), and
// beside it the DOCX inclusions paragraph (if any) and the labelled paragraphs
// or lists (loans, scholarships) as cards, in DOCX order.
export default function StateFees({ content }: { content: StateLandingContent }) {
  const { fees, eyebrows } = content;
  const { columns, rows, total } = fees.table;
  const amountColumn = fees.table.amountColumn ?? 1;
  // Without a separate total line, the first row is the total (as before).
  const totalIndex = total ? -1 : 0;

  return (
    <section id="fees" className={`${HY_TINT} scroll-mt-24`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#123b79]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading eyebrow={eyebrows.fees} lead={fees.heading} />
          <div>
            <p className={BODY_TEXT}>
              <Rich value={fees.intro} />
            </p>
            {fees.beforeTable && <p className={`mt-3 ${BODY_TEXT}`}>{fees.beforeTable}</p>}
          </div>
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
                {rows.map(([first, second], index) => {
                  const isTotal = index === totalIndex;
                  // The amount cell is bold and kept on one line; the other
                  // cell is the row's label.
                  const labelClass = isTotal ? "font-bold text-[#172f59]" : "font-medium text-slate-600";
                  const amountClass = `whitespace-nowrap font-bold ${isTotal ? "text-[#c31e3b]" : "text-[#172f59]"}`;

                  return (
                    <tr key={`${first}|${second}`} className={isTotal ? "bg-[#f8faff]" : undefined}>
                      <th scope="row" className={`px-5 py-3.5 sm:px-6 ${amountColumn === 0 ? amountClass : labelClass}`}>
                        {first}
                      </th>
                      <td className={`px-5 py-3.5 sm:px-6 ${amountColumn === 1 ? amountClass : labelClass}`}>
                        {second}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              {total && (
                <tfoot>
                  <tr className="border-t border-slate-100 bg-[#f8faff]">
                    <th scope="row" colSpan={2} className="px-5 py-3.5 font-bold text-[#172f59] sm:px-6">
                      {total.label} <span className="whitespace-nowrap text-[#c31e3b]">{total.amount}</span>
                    </th>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>

          <div className="grid gap-4 self-start">
            {fees.inclusions && (
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f4c542]/15 text-[#9a7400]">
                  <Laptop size={19} aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{fees.inclusions}</p>
              </article>
            )}

            {fees.cards.map(({ label, text, points }) => {
              const Icon = /loan/i.test(label) ? Landmark : Award;

              return (
                <article key={label} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123b79]/8 text-[#123b79]">
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#172f59]">{label}</h3>
                  </div>
                  {text && <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>}
                  {points && (
                    <ul className="mt-3 space-y-2">
                      {points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-6 text-slate-600">
                          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c31e3b]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
