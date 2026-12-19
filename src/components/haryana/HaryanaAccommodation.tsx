import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { Eyebrow } from "@/components/haryana/HaryanaUi";
import { EYEBROWS, HARYANA_STAY } from "@/data/haryana-landing-content";

// DOCX "Where Can You Stay Around the Dwarka Campus?" as the design
// reference's navy "Prefer to stay near campus?" strip (Haryana page.pdf,
// page 2), shown at the end of the travel section. All DOCX text is kept; the
// button is the DOCX "Get Hostel Details" (Request a Call Back form).
export default function HaryanaAccommodation() {
  return (
    <div id="accommodation" className="mt-6 scroll-mt-24 overflow-hidden rounded-2xl bg-[#071a38] p-6 text-white sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
        <div>
          <Eyebrow tone="gold">{EYEBROWS.stay}</Eyebrow>
          <h2 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">{HARYANA_STAY.heading}</h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-7 text-white/70">{HARYANA_STAY.intro}</p>
        </div>

        <HaryanaCtaButtons buttons={HARYANA_STAY.buttons} tone="dark" className="lg:pt-10" />
      </div>

      <ul className="mt-8 grid gap-4 border-t border-white/10 pt-8 lg:grid-cols-3">
        {HARYANA_STAY.options.map((option) => (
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
  );
}
