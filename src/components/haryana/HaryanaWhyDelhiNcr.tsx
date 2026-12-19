import { Briefcase, Home, Route, Wallet } from "lucide-react";

import { BODY_TEXT, CARD, CardCircle, CardNumber, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import { EYEBROWS, HARYANA_WHY, splitLead } from "@/data/haryana-landing-content";

const ICONS = [Home, Briefcase, Route, Wallet];

// Already the layout of the design reference's "Why Haryana students choose
// us" section (Haryana page.pdf, page 1): heading beside the intro, then four
// icon cards in a row on desktop (one per DOCX bullet).
export default function HaryanaWhyDelhiNcr() {
  return (
    <section id="why-delhi-ncr" className={`${HY_WHITE} scroll-mt-24`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#123b79]/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#c31e3b]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading eyebrow={EYEBROWS.why} lead={HARYANA_WHY.heading} />
          <p className={BODY_TEXT}>{HARYANA_WHY.intro}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HARYANA_WHY.points.map((point, index) => {
            const Icon = ICONS[index];
            const { label, text } = splitLead(point);

            return (
              <li key={point} className={CARD}>
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123b79]/8 text-[#123b79] transition-all duration-300 group-hover:bg-[#c31e3b] group-hover:text-white">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <CardNumber index={index} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#172f59]">{label}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">{text}</p>

                <CardCircle />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
