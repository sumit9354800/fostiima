import HaryanaCtaButtons from "@/components/haryana/HaryanaCtaButtons";
import { Eyebrow } from "@/components/haryana/HaryanaUi";
import { EYEBROWS, HARYANA_ENQUIRY } from "@/data/haryana-landing-content";

// DOCX "Enquiry Form". The buttons open the site's existing Request a Call Back
// and Apply Online forms; no new form or API is added for this page.
export default function HaryanaApply() {
  return (
    <section id="apply" className="relative scroll-mt-24 overflow-hidden bg-[#071a38] px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[360px] w-[360px] rounded-full bg-[#c31e3b]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-[10%] h-[320px] w-[320px] rounded-full bg-[#123b79]/50 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <Eyebrow tone="gold">{EYEBROWS.enquiry}</Eyebrow>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-4xl lg:text-[42px]">
            {HARYANA_ENQUIRY.heading}
          </h2>
          <p className="mt-5 text-base leading-7 text-white/70">{HARYANA_ENQUIRY.text}</p>
        </div>

        <HaryanaCtaButtons buttons={HARYANA_ENQUIRY.buttons} tone="dark" className="shrink-0" />
      </div>
    </section>
  );
}
