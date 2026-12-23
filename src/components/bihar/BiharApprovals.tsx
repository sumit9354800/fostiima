import Link from "next/link";
import { BadgeCheck, FileCheck2, PenLine } from "lucide-react";

import { BODY_TEXT, CARD, CardCircle, SectionHeading, TEXT_LINK } from "@/components/haryana/HaryanaUi";
import { HY_TINT } from "@/components/haryana/haryana-layout";
import { EYEBROWS, BIHAR_APPROVALS } from "@/data/bihar-landing-content";

// DOCX "Is the PGDM Approved? Which Entrance Score is Best?": the three bulleted
// points as icon cards, then the closing line in a red-edged panel (as on the Haryana page).
export default function BiharApprovals() {
  const { aicte, aiu, scores } = BIHAR_APPROVALS;

  return (
    <section id="approvals" className={`${HY_TINT} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={EYEBROWS.approvals} lead={BIHAR_APPROVALS.heading} />
          <p className={`mt-5 ${BODY_TEXT}`}>{BIHAR_APPROVALS.intro}</p>
        </div>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          <li className={CARD}>
            <CardIcon Icon={BadgeCheck} />
            <h3 className="mt-6 text-lg font-bold text-[#172f59]">{aicte.label}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {aicte.before}
              <Link href={aicte.href} className={TEXT_LINK}>
                {aicte.link}
              </Link>
              {aicte.after}
            </p>
            <CardCircle />
          </li>

          <li className={CARD}>
            <CardIcon Icon={FileCheck2} />
            <h3 className="mt-6 text-lg font-bold text-[#172f59]">{aiu.label}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">{aiu.text}</p>
            <CardCircle />
          </li>

          {/* The document's entrance-score bullet has no label, so no heading. */}
          <li className={CARD}>
            <CardIcon Icon={PenLine} />
            <p className="mt-6 text-sm leading-6 text-slate-500">{scores.text}</p>
            <CardCircle />
          </li>
        </ul>

        <div className="mt-6 rounded-2xl border border-slate-200 border-l-4 border-l-[#c31e3b] bg-white p-6 sm:p-8">
          <p className="text-base font-semibold leading-7 text-[#172f59] sm:text-lg">{BIHAR_APPROVALS.noScore}</p>
        </div>
      </div>
    </section>
  );
}

function CardIcon({ Icon }: { Icon: typeof BadgeCheck }) {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123b79]/8 text-[#123b79] transition-all duration-300 group-hover:bg-[#c31e3b] group-hover:text-white">
      <Icon size={20} aria-hidden="true" />
    </div>
  );
}
