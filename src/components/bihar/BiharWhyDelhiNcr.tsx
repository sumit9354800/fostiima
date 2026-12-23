import { Briefcase, Building2, CalendarHeart, Languages, TrainFront } from "lucide-react";

import { BODY_TEXT, CARD, CardCircle, CardNumber, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import { EYEBROWS, BIHAR_WHY } from "@/data/bihar-landing-content";

const ICONS = [Briefcase, Building2, TrainFront, Languages, CalendarHeart];

// Layout of the reference page's "The FOSTIIMA Difference" section: heading
// beside the intro, then one numbered icon card per document bullet (five).
export default function BiharWhyDelhiNcr() {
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
          <SectionHeading eyebrow={EYEBROWS.why} lead={BIHAR_WHY.heading} />
          <p className={BODY_TEXT}>{BIHAR_WHY.intro}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {BIHAR_WHY.points.map((point, index) => {
            const Icon = ICONS[index];

            return (
              <li key={point.label} className={CARD}>
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123b79]/8 text-[#123b79] transition-all duration-300 group-hover:bg-[#c31e3b] group-hover:text-white">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <CardNumber index={index} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#172f59]">{point.label}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">{point.text}</p>

                <CardCircle />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
