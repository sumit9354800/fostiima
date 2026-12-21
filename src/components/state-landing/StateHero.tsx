import { ArrowDown, MapPin } from "lucide-react";

import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { PAGE_X } from "@/components/haryana/haryana-layout";
import StateRouteMap from "@/components/state-landing/StateRouteMap";
import type { StateLandingContent } from "@/components/state-landing/types";

const YEAR = "(2027-29)";

// Keeps "(2027-29)" on the same line as the word before it, as on the Haryana
// page. Only where the line may break changes; the text is not changed.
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

// Hero in the Haryana/Bihar layout: navy, text and actions on the left, the
// page's schematic route map on the right, the campus address and "Explore"
// along the bottom. The first occurrence of hero.accent in the H1 is shown in
// red, without changing the heading's words.
export default function StateHero({ content }: { content: StateLandingContent }) {
  const { hero, key, routeMap } = content;
  const at = hero.h1.indexOf(hero.accent);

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
              {at >= 0 ? (
                <>
                  {hero.h1.slice(0, at)}
                  <span className="text-[#e8475f]">{hero.accent}</span>
                  {withYearKept(hero.h1.slice(at + hero.accent.length))}
                </>
              ) : (
                withYearKept(hero.h1)
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-[17px] sm:leading-8">{hero.intro}</p>

            <HaryanaCtaButtons buttons={hero.buttons} tone="dark" className="mt-9" />
          </div>

          <StateRouteMap id={key} map={routeMap} />
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 sm:pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex max-w-2xl items-start gap-2 text-sm leading-5 text-white/50">
              <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              {hero.address}
            </p>

            <a
              href="#why-delhi-ncr"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-white"
            >
              Explore
              <ArrowDown size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
