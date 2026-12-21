import Image from "next/image";
import { BookOpen, CalendarDays, GraduationCap, Layers, MapPin } from "lucide-react";

import { BODY_TEXT, SectionHeading } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import { Parts, Rich } from "@/components/state-landing/Rich";
import type { StateLandingContent } from "@/components/state-landing/types";

const FACT_STYLES = [
  "bg-[#123b79]/8 text-[#123b79]",
  "bg-[#c31e3b]/8 text-[#c31e3b]",
  "bg-[#f4c542]/15 text-[#9a7400]",
  "bg-[#123b79]/8 text-[#123b79]",
];

/** Icon for a DOCX fact, by its label (falls back to Layers). */
function factIcon(label: string) {
  if (/duration/i.test(label)) return CalendarDays;
  if (/internship/i.test(label)) return GraduationCap;
  if (/campus/i.test(label)) return MapPin;
  return Layers;
}

// The Haryana/Bihar programme layout: heading and campus image on the left;
// intro, specialisations and the DOCX facts as cards on the right, then the
// programme-page sentence.
export default function StateProgramme({ content }: { content: StateLandingContent }) {
  const { programme, eyebrows } = content;
  const { image, specialisations } = programme;

  return (
    <section id="programme" className={`${HY_WHITE} scroll-mt-24`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-[#123b79]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={eyebrows.programme} lead={programme.heading} />

            <div className="mt-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#123b79] text-white">
              <BookOpen size={25} aria-hidden="true" />
            </div>

            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 420px, 100vw"
                className="h-auto w-full"
              />
            </div>
          </div>

          <div>
            <p className={BODY_TEXT}>{programme.intro}</p>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-[#f5f8fc] p-6">
              <h3 className="text-sm font-bold text-[#172f59]">{specialisations.label}</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate-600">
                <Parts parts={specialisations.parts} />
              </p>
            </div>

            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {programme.facts.map((fact, index) => {
                const Icon = factIcon(fact.label);

                return (
                  // An odd last card spans both columns, so a three-fact list has no gap.
                  <li key={fact.label} className="rounded-xl border border-slate-200 bg-white p-5 sm:last:odd:col-span-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${FACT_STYLES[index % FACT_STYLES.length]}`}
                    >
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-[#172f59]">{fact.label}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{fact.text}</p>
                  </li>
                );
              })}
            </ul>

            <p className={`mt-8 ${BODY_TEXT}`}>
              <Rich value={programme.curriculum} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
