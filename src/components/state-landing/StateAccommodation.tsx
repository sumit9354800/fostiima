import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { Eyebrow } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import type { StateLandingContent } from "@/components/state-landing/types";

// Whole class names so Tailwind generates them.
const OPTION_COLS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "sm:grid-cols-2 xl:grid-cols-4",
};

// The Haryana/Bihar navy hostel/PG strip, as its own section after Travel (as
// on the Bihar page): eyebrow, H2 and intro beside "Get Hostel Details", then
// the DOCX bullets, then the DOCX closing line if any.
export default function StateAccommodation({ content }: { content: StateLandingContent }) {
  const { stay, eyebrows } = content;

  return (
    <section id="accommodation" className={`${HY_WHITE} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#071a38] p-6 text-white sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
          <div>
            <Eyebrow tone="gold">{eyebrows.stay}</Eyebrow>
            <h2 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">{stay.heading}</h2>
            <p className="mt-4 max-w-3xl text-[15px] leading-7 text-white/70">{stay.intro}</p>
          </div>

          <HaryanaCtaButtons buttons={stay.buttons} tone="dark" className="lg:pt-10" />
        </div>

        <ul
          className={`mt-8 grid gap-6 border-t border-white/10 pt-8 ${OPTION_COLS[stay.options.length] ?? "sm:grid-cols-2"}`}
        >
          {stay.options.map((option) => (
            <li key={option.label ?? option.text} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f4c542]" />
              <div>
                {option.label && <h3 className="text-base font-bold text-white">{option.label}</h3>}
                <p className={`${option.label ? "mt-1 " : ""}text-sm leading-6 text-white/70`}>{option.text}</p>
              </div>
            </li>
          ))}
        </ul>

        {stay.outro && <p className="mt-8 border-t border-white/10 pt-6 text-[15px] leading-7 text-white/80">{stay.outro}</p>}
      </div>
    </section>
  );
}
