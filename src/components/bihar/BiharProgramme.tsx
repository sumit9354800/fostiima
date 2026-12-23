import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { BookOpen, CalendarDays, Globe2, MapPin } from "lucide-react";

import { BODY_TEXT, SectionHeading, TEXT_LINK } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import { EYEBROWS, BIHAR_PROGRAMME } from "@/data/bihar-landing-content";

const FACT_ICONS = [
  { Icon: Globe2, className: "bg-[#c31e3b]/8 text-[#c31e3b]" },
  { Icon: CalendarDays, className: "bg-[#123b79]/8 text-[#123b79]" },
  { Icon: MapPin, className: "bg-[#f4c542]/15 text-[#9a7400]" },
];

const PANEL = "rounded-2xl border border-slate-200 bg-[#f5f8fc] p-6";

// Layout of the reference page's Faculty section: heading and image on the
// left, text and highlight cards on the right. The document's six bullets, in
// order: Specializations, Dual specialization and Additional Courses as
// full-width panels, then Beyond the classroom, Duration and Campus as cards.
export default function BiharProgramme() {
  const { image, specialisations, details, curriculum } = BIHAR_PROGRAMME;

  return (
    <section id="programme" className={`${HY_WHITE} scroll-mt-24`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-[#123b79]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={EYEBROWS.programme} lead={BIHAR_PROGRAMME.heading} />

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
            <p className={BODY_TEXT}>{BIHAR_PROGRAMME.intro}</p>

            {/* The document's names joined by ", " exactly as written, each linked. */}
            <div className={`mt-8 ${PANEL}`}>
              <h3 className="text-sm font-bold text-[#172f59]">{specialisations.label}</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate-600">
                {specialisations.items.map((item, index) => (
                  <Fragment key={item.href}>
                    {index > 0 && ", "}
                    <Link href={item.href} className={TEXT_LINK}>
                      {item.name}
                    </Link>
                  </Fragment>
                ))}
              </p>
            </div>

            {details.map((detail) => (
              <div key={detail.label} className={`mt-4 ${PANEL}`}>
                <h3 className="text-sm font-bold text-[#172f59]">{detail.label}</h3>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">{detail.text}</p>
              </div>
            ))}

            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {BIHAR_PROGRAMME.facts.map((fact, index) => {
                const { Icon, className } = FACT_ICONS[index];

                return (
                  <li key={fact.label} className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${className}`}>
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-[#172f59]">{fact.label}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">{fact.text}</p>
                  </li>
                );
              })}
            </ul>

            <p className={`mt-8 ${BODY_TEXT}`}>
              {curriculum.before}
              <Link href={curriculum.href} className={TEXT_LINK}>
                {curriculum.link}
              </Link>
              {curriculum.after}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
