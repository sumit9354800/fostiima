import { ArrowDown, MapPin } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { HARYANA_HERO, HARYANA_PROGRAMME } from "@/data/haryana-landing-content";

// Same layout and treatment as the /fostiima-strength hero
// (src/components/strength/StrengthHero.tsx): navy background, colour
// blooms, faint grid, large H1, intro, two actions and a bottom row.
// Text is from the DOCX (src/data/haryana-landing-content.ts).
export default function HaryanaHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071a38] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#c31e3b]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-[15%] h-[380px] w-[380px] rounded-full bg-[#123b79]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[25%] top-1/2 h-40 w-40 rounded-full bg-[#f4c542]/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="max-w-5xl">
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            {HARYANA_HERO.h1}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            {HARYANA_HERO.intro}
          </p>


          <HaryanaCtaButtons buttons={HARYANA_HERO.buttons} tone="dark" className="mt-9" />
        </div>

        <div className="mt-16 border-t border-white/10 pt-6 sm:mt-20 sm:pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex max-w-2xl items-start gap-2 text-md leading-5 text-white/45">
              <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              {/* The DOCX address (PGDM section), repeated here as the reference hero's meta row. */}
              {HARYANA_PROGRAMME.facts.find((fact) => fact.label === "Address:")?.text}
            </p>

            <a
              href="#why-delhi-ncr"
              className="group inline-flex shrink-0 items-center gap-2 text-md font-semibold uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-white"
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
