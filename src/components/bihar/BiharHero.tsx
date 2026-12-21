import { ArrowDown, MapPin } from "lucide-react";

import BiharRouteMap from "@/components/bihar/BiharRouteMap";
import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { PAGE_X } from "@/components/haryana/haryana-layout";
import { BIHAR_HERO, BIHAR_PROGRAMME } from "@/data/bihar-landing-content";

const ACCENT = "Bihar";

// Hero in the layout of the Haryana page's hero (HaryanaHero.tsx): navy, text
// and actions on the left, the schematic route map on the right, the address
// and "Explore" link along the bottom. Text is the DOCX text
// (src/data/bihar-landing-content.ts); the first "Bihar" in the H1 is shown in
// red, as "Haryana" is on that page, without changing the heading's words.
export default function BiharHero() {
  const [beforeAccent, ...rest] = BIHAR_HERO.h1.split(ACCENT);
  const afterAccent = rest.join(ACCENT);

  return (
    <section className={`relative isolate overflow-hidden bg-[#071a38] text-white ${PAGE_X}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#c31e3b]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-[15%] h-[380px] w-[380px] rounded-full bg-[#123b79]/50 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <h1 className="text-[34px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-[46px] xl:text-[52px]">
              {rest.length > 0 ? (
                <>
                  {beforeAccent}
                  <span className="text-[#e8475f]">{ACCENT}</span>
                  {afterAccent}
                </>
              ) : (
                BIHAR_HERO.h1
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-[17px] sm:leading-8">
              {BIHAR_HERO.intro}
            </p>

            <HaryanaCtaButtons buttons={BIHAR_HERO.buttons} tone="dark" className="mt-9" />
          </div>

          <BiharRouteMap />
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 sm:pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex max-w-2xl items-start gap-2 text-sm leading-5 text-white/50">
              <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              {/* The DOCX address (PGDM section), repeated here as the hero's meta row. */}
              {BIHAR_PROGRAMME.facts.find((fact) => fact.label === "Campus:")?.text}
            </p>

            <a
              href="#why-delhi-ncr"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-white"
            >
              Explore
              <ArrowDown
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
