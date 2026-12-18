import { BedDouble, Car, ShieldCheck } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { BODY_TEXT, CARD, CardCircle, CardNumber, SECTION_WHITE, SectionHeading } from "@/components/haryana/HaryanaUi";
import { EYEBROWS, HARYANA_STAY } from "@/data/haryana-landing-content";

const ICONS = [BedDouble, Car, ShieldCheck];

// DOCX "Where Can You Stay Around the Dwarka Campus?": the bulleted options as
// numbered icon cards and the "Get Hostel Details" button.
export default function HaryanaAccommodation() {
  return (
    <section id="accommodation" className={`${SECTION_WHITE} scroll-mt-24`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#c31e3b]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading eyebrow={EYEBROWS.stay} lead={HARYANA_STAY.heading} />
          <p className={BODY_TEXT}>{HARYANA_STAY.intro}</p>
        </div>

        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {HARYANA_STAY.options.map((option, index) => {
            const Icon = ICONS[index];

            return (
              <li key={option.label} className={CARD}>
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123b79]/8 text-[#123b79] transition-all duration-300 group-hover:bg-[#c31e3b] group-hover:text-white">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <CardNumber index={index} />
                </div>
                <h3 className="mt-6 text-lg font-bold text-[#172f59]">{option.label}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">{option.text}</p>
                <CardCircle />
              </li>
            );
          })}
        </ul>

        <HaryanaCtaButtons buttons={HARYANA_STAY.buttons} tone="light" className="mt-8" />
      </div>
    </section>
  );
}
