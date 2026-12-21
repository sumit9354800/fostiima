import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { Eyebrow } from "@/components/haryana/HaryanaUi";
import { HY_WHITE } from "@/components/haryana/haryana-layout";
import { EYEBROWS, BIHAR_STAY } from "@/data/bihar-landing-content";

// DOCX "Living in Dwarka: Hostels, PGs and First-Week Tips" in the Haryana
// page's navy hostel/PG strip (HaryanaAccommodation.tsx). On this page it stays
// its own section, in its own place after Travel: eyebrow, H2 and intro beside
// the "Get Hostel Details" button, then the four DOCX tips.
export default function BiharAccommodation() {
  return (
    <section id="accommodation" className={`${HY_WHITE} scroll-mt-24`}>
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#071a38] p-6 text-white sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
          <div>
            <Eyebrow tone="gold">{EYEBROWS.stay}</Eyebrow>
            <h2 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">{BIHAR_STAY.heading}</h2>
            <p className="mt-4 max-w-3xl text-[15px] leading-7 text-white/70">{BIHAR_STAY.intro}</p>
          </div>

          <HaryanaCtaButtons buttons={BIHAR_STAY.buttons} tone="dark" className="lg:pt-10" />
        </div>

        <ul className="mt-8 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 xl:grid-cols-4">
          {BIHAR_STAY.options.map((option) => (
            <li key={option.label} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f4c542]" />
              <div>
                <h3 className="text-base font-bold text-white">{option.label}</h3>
                <p className="mt-1 text-sm leading-6 text-white/70">{option.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
