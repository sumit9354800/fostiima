import { ArrowDown, MapPin } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import HaryanaRouteMap from "@/components/haryana/HaryanaRouteMap";
import { PAGE_X } from "@/components/haryana/haryana-layout";
import { HARYANA_HERO, HARYANA_PROGRAMME } from "@/data/haryana-landing-content";

const ACCENT = "Haryana";
const YEAR = "(2027-29)";

// Keeps the year on the same line as the word before it: that word, the
// spacing as written and the year go in one no-wrap span. The heading text is
// unchanged; only where the line may break changes.
function withYearKept(text: string) {
  const at = text.lastIndexOf(YEAR);
  if (at < 0) return text;
  const lead = text.slice(0, at);
  const word = lead.match(/\S+\s*$/)?.[0] ?? "";
  return (
    <>
      {lead.slice(0, lead.length - word.length)}
      <span className="whitespace-nowrap">
        {word}
        {text.slice(at)}
      </span>
    </>
  );
}

// Hero after the design reference (Haryana page.pdf, page 1): navy, text and
// actions on the left, the highway route map on the right. Text is the DOCX
// text (src/data/haryana-landing-content.ts); "Haryana" in the H1 is shown in
// red as in the reference, without changing the heading's words.
export default function HaryanaHero() {
  const [beforeAccent, ...rest] = HARYANA_HERO.h1.split(ACCENT);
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
                  {withYearKept(afterAccent)}
                </>
              ) : (
                withYearKept(HARYANA_HERO.h1)
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-[17px] sm:leading-8">
              {HARYANA_HERO.intro}
            </p>

            <HaryanaCtaButtons buttons={HARYANA_HERO.buttons} tone="dark" className="mt-9" />
          </div>

          <HaryanaRouteMap />
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 sm:pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex max-w-2xl items-start gap-2 text-sm leading-5 text-white/50">
              <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              {/* The DOCX address (PGDM section), repeated here as the hero's meta row. */}
              {HARYANA_PROGRAMME.facts.find((fact) => fact.label === "Address:")?.text}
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
