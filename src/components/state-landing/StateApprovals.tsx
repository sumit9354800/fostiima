import { BadgeCheck, FileCheck2, PenLine } from "lucide-react";

import { BODY_TEXT, CARD, CardCircle, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_TINT } from "@/components/haryana/haryana-layout";
import { Rich } from "@/components/state-landing/Rich";
import type { StateLandingContent } from "@/components/state-landing/types";

// Whole class names so Tailwind generates them: three cards in a row, or four
// as two by two on tablets and one row on desktop (the West Bengal page).
const ITEM_COLS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const ICONS = [BadgeCheck, FileCheck2, PenLine];

// Haryana/Bihar approvals layout: the DOCX bullets as icon cards, then the
// DOCX closing line (if any) in a red-edged panel.
export default function StateApprovals({ content }: { content: StateLandingContent }) {
  const { approvals, eyebrows } = content;

  return (
    <section id="approvals" className={`${HY_TINT} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={eyebrows.approvals} lead={approvals.heading} />
          <p className={`mt-5 ${BODY_TEXT}`}>{approvals.intro}</p>
        </div>

        <ul className={`mt-10 grid gap-4 ${ITEM_COLS[approvals.items.length] ?? "lg:grid-cols-3"}`}>
          {approvals.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];

            return (
              <li key={item.label} className={CARD}>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123b79]/8 text-[#123b79] transition-all duration-300 group-hover:bg-[#c31e3b] group-hover:text-white">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-[#172f59]">{item.label}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  <Rich value={item.text} />
                </p>
                <CardCircle />
              </li>
            );
          })}
        </ul>

        {approvals.closing && (
          <div className="mt-6 rounded-2xl border border-slate-200 border-l-4 border-l-[#c31e3b] bg-white p-6 sm:p-8">
            <p className="text-base font-semibold leading-7 text-[#172f59] sm:text-lg">{approvals.closing}</p>
          </div>
        )}
      </div>
    </section>
  );
}
